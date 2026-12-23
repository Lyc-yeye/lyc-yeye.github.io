import numpy as np
from matplotlib import pyplot as plt
import pinosolve as ps

fig,ax=plt.subplots(figsize=(8,5),layout='constrained')
ax.spines[['top','right']].set_visible(False)
ax.tick_params(colors='#415668',labelsize=10)

ax.grid(color='#e0e8eb',linewidth=.8)
ax.set_axisbelow(True)
ax.set_prop_cycle(color=['#096c78','#ec633b','#4458b5'])
def line(x,ys,axis,field):
    if isinstance(field,str):
        ax.plot(x,ys,lw=2.6)
        ax.set_ylabel(field)
    else:
        for y,name in zip(ys,field):
            ax.plot(x,y,label=name,lw=2.4)
        ax.legend(frameon=False,ncol=len(field),loc='lower center',
                  bbox_to_anchor=(.5,1))
    ax.set_xlabel(axis)
    ax.margins(x=.025,y=.12)

# Registered single-case output
omega=np.array([0.03, 0.1, 0.5, 1.0, 2.0, 5.0, 12.0])
sigma=np.array([[0.04515283101353895, 36.4773812104143], [0.04567161646495865, 10.907545607580388], [0.06052473771571931, 1.9900488948601696], [0.12258067671377271, 0.6788272661152109], [0.5624108574856868, -0.21911580031040614], [1.0195371945832599, -0.010687708844861971], [1.0003748365392335, 9.412212431480839e-07]])
for a,n in zip(sigma.T,['Re sigma','Im sigma']):
    ax.scatter(omega,a,label=n,s=50)
ax.set_xscale('log')
ax.set_xlabel('omega')
ax.set_ylabel('Conductivity')
ax.legend(frameon=False)

ps.save_figure(fig,'case-60.png',auto_report=True,
    title='Holographic conductivity · q = 2',
    caption='Registered single-case output / Complex conductivity at seven prescribed frequencies on a log axis.',
    description='The response depends on a stationary background. The imaginary part grows at low frequencies. Only sampled points are shown.')
plt.close(fig)
