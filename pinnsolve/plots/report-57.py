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
x,t=np.meshgrid(*[np.linspace(0,1,201)]*2)
heat(x,t,np.sin(np.pi*x)*np.exp(-.15*np.pi**2*t),'u',ylabel='t')

ps.save_figure(fig,'case-57.png',auto_report=True,
    title='Heat conduction',
    caption='Analytic reference / Space-time temperature field with zero boundary values.',
    description='Diffusivity is 0.15. The center temperature decays as exp(−0.15π²t), with fixed zero endpoints.')
plt.close(fig)
