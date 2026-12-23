import numpy as np
from matplotlib import pyplot as plt

q={'domain': [-10, 10], 'T': 10, 'pad': 0.2886002886002886, 'center': [0, 0], 'sigma': 0.3, 'speed': [[3, 3, 3, -0.7], [-5, -5, 4, -0.6], [-2, 2, 2, 0.7], [3, -4, 3, 0.6]], 'bc': 'cpml', 'reflection': 0.001, 'alpha': 10.471975511965978, 'frames': 10, 'axis': 100}
fig,ax=plt.subplots(figsize=(6,4.4),layout='constrained')
s=np.linspace(*q['domain'],241)
x,z=np.meshgrid(s,s)
c=1+sum(a*np.exp(-((x-x0)**2+(z-z0)**2)/(2*w**2))
        for x0,z0,w,a in q['speed'])
im=ax.pcolormesh(x,z,c,cmap='Blues',shading='auto')
ax.contour(x,z,c,levels=np.arange(.4,1.61,.2),colors='#5485b3',linewidths=.8)
ax.scatter(*q['center'],s=125,marker='*',color='#ffb54c',edgecolor='#693009',lw=.6)
ax.set(xlabel='x',ylabel='z',aspect='equal')
fig.colorbar(im,ax=ax,pad=.045,label='Wave speed c(x, z)')
import pinosolve as ps
ps.save_figure(fig,'case-G02.png',title='Gaussian pulse in a heterogeneous medium',caption='Four Gaussian anomalies define the speed field. The star marks the initial pulse.',description='A pulse starting at the origin changes shape as the propagation speed varies. Compare arrivals along x and z. Contours indicate equal speed.',auto_report=True)
plt.close(fig)
