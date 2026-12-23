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

# Prescribed input / coefficient
z=np.linspace(0,1,301)
a=np.cos(2*np.pi*z)
line(z,[0.22027690853993448*a,1.3344387924774692*a],'z',['P','dP/dt'])

ps.save_figure(fig,'case-02.png',auto_report=True,
    title='Polarized Gowdy spacetime',
    caption='Prescribed input / coefficient / Field and time derivative over one period.',
    description='Initial data start at t = 1. Both curves share a phase. Values and first spatial derivatives must agree across the seam.')
plt.close(fig)
