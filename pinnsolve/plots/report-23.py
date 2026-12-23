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
x,y=np.meshgrid(*[np.linspace(0,1,201)]*2)
u=-np.sin(np.pi*x)**2*np.sin(2*np.pi*y)
v=np.sin(2*np.pi*x)*np.sin(np.pi*y)**2
d=np.hypot(x-.5,y-.75)-.15
heat(x,y,d,'Signed distance',u,v)
ax.contour(x,y,d,levels=[0],colors='white',linewidths=2)

ps.save_figure(fig,'case-23.png',auto_report=True,
    title='Vortex transport · level set',
    caption='Prescribed input / coefficient / Initial signed distance and prescribed flow. The white circle marks the zero level.',
    description='The circle is centered at (0.5, 0.75) with radius 0.15. Flow reversal tests interface deformation and recovery.')
plt.close(fig)
