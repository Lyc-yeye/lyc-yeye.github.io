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
sigma=np.array([[0.11216500078349334, 32.10934228084523], [0.11300246257454938, 9.595419901420795], [0.13623599671654285, 1.7205353388241544], [0.22256270148544444, 0.5473930744437423], [0.6581718535974657, -0.18525750149958975], [1.0151746124202685, -0.010617017145251583], [1.0003566518189455, -1.3167089627577383e-05]])
for a,n in zip(sigma.T,['Re sigma','Im sigma']):
    ax.scatter(omega,a,label=n,s=50)
ax.set_xscale('log')
ax.set_xlabel('omega')
ax.set_ylabel('Conductivity')
ax.legend(frameon=False)

ps.save_figure(fig,'case-61.png',auto_report=True,
    title='Holographic conductivity · q = 4',
    caption='Registered single-case output / Complex conductivity at seven prescribed frequencies on a log axis.',
    description='The response depends on a stationary background. The imaginary part grows at low frequencies. Only sampled points are shown.')
plt.close(fig)
