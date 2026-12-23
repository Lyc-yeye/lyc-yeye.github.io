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
x=np.array([-2,-0.27,-0.27,2])
L,R=np.array([0.74, -0.35, 0.21]),np.array([0.95, 0.22, 1.75])
line(x,np.array([L,L,R,R]).T,'x',['Density','Velocity','Pressure'])

ps.save_figure(fig,'case-42.png',auto_report=True,
    title='Reversed pressure jump',
    caption='Prescribed input / coefficient / Initial time 0.17, interface x = -0.27, γ = 1.5.',
    description='The high pressure is on the right. Check the direction of wave travel. Left and right states in density, velocity, pressure order are [0.74, -0.35, 0.21] and [0.95, 0.22, 1.75].')
plt.close(fig)
