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

# Prescribed input / coefficient
x,y=np.meshgrid(*[np.linspace(-1,1,201)]*2)
u=-np.exp(x)*np.sin(y)-np.cos(x+y)
v=-np.exp(y)*np.sin(x)-np.exp(x)*np.cos(y)
w=-np.sin(x+y)-np.exp(y)*np.cos(x)
heat(x,y,np.sqrt(u*u+v*v+w*w),'Speed',u,v)

ps.save_figure(fig,'case-48.png',auto_report=True,
    title='Ethier–Steinman flow',
    caption='Prescribed input / coefficient / Speed on z = 0 at t = 0 with in-plane streamlines.',
    description='Color includes vertical velocity. The projected streamlines do not represent three-dimensional particle paths.')
plt.close(fig)
