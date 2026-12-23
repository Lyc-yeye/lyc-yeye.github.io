import numpy as np
from matplotlib import pyplot as plt
import pinosolve as ps

fig,ax=plt.subplots(figsize=(8,5))
ax.spines[['top','right']].set_visible(False)
ax.tick_params(colors='#415668',labelsize=10)

fig.subplots_adjust(left=.11,right=.92,bottom=.13,top=.95)
from matplotlib.colors import LinearSegmentedColormap
def heat(x,y,z,label,u=None,v=None,ylabel='y'):
    colors=['#142b62','#185595','#209eae','#91dfcb',
            '#f8ecb6','#ffb367','#e55339','#851e40']
    cmap=LinearSegmentedColormap.from_list('field',colors,N=512)
    im=ax.pcolormesh(x,y,z,shading='gouraud',cmap=cmap,rasterized=True)
    if u is not None:
        ax.streamplot(x,y,u,v,density=1.15,color='#ffffffbb',
                      linewidth=.86,arrowsize=.78)
    if ylabel=='y':
        ax.set_aspect('equal')
    ax.set(xlabel='x',ylabel=ylabel)
    fig.colorbar(im,ax=ax,pad=.035,aspect=32,label=label,shrink=.92)
    ax.set_anchor('C')

# Analytic reference
x,t=np.meshgrid(np.linspace(0,2*np.pi,281),np.linspace(0,1,241))
heat(x,t,np.sin(x-40*t),'u',ylabel='t')

ps.save_figure(fig,'case-21.png',auto_report=True,
    title='Periodic advection · speed 40',
    caption='Analytic reference / Translation of a periodic sine wave in space and time.',
    description='The reference phase is x−40t. The amplitude stays constant. Compare peak arrival times at a fixed location to detect phase drift.')
plt.close(fig)
