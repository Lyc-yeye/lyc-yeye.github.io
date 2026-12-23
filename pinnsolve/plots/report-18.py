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

# Analytic reference
x=np.linspace(-1,1,401)
line(x,np.sin(2.1*np.pi*x),'x','u')

ps.save_figure(fig,'case-18.png',auto_report=True,
    title='Forced Burgers · sine',
    caption='Analytic reference / Reference profile with angular frequency 2.1π.',
    description='Both endpoints are nonzero. Enforcing homogeneous conditions would change the manufactured problem.')
plt.close(fig)
