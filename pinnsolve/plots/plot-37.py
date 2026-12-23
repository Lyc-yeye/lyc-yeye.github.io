import numpy as np
from matplotlib import pyplot as plt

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
x=np.array([-0.8,0.04,0.04,0.8])
L,R=np.array([0.8, 0.1, 0.7]),np.array([0.2, -0.03, 0.15])
line(x,np.array([L,L,R,R]).T,'coord',['Density','Velocity','Pressure'])

fig.savefig('case-37.png',dpi=154,facecolor='white')
plt.close(fig)
