import numpy as np
from matplotlib import pyplot as plt

q={'domain': [0, 1000], 'T': 1004.0899999999999, 'pad': 100, 'h': 10, 'bc': 'sponge', 'layers': [1.5, 2.5], 'transition': 505, 'f0': 0.01, 'peak': 100, 'source': [500, 20], 'frames': 410, 'axis': 101}
fig,ax=plt.subplots(figsize=(6,4.4),layout='constrained')
lo,hi=q['domain']
z=q['transition']
for top,base,c,col in [(lo,z,q['layers'][0],'#e5f2ff'),(z,hi,q['layers'][1],'#2272bd')]:
    ax.axhspan(top,base,color=col)
    ax.text(500,(top+base)/2,f'c = {c}',ha='center',va='center',
            fontsize=16,color='#103969' if top==lo else 'white',weight='bold')
ax.axhline(z,color='#0d3e77',ls='--',lw=1.4)
ax.scatter(*q['source'],s=110,marker='*',color='#e24d26',zorder=3)
ax.annotate('Source',q['source'],xytext=(580,105),fontsize=11,
            arrowprops={'arrowstyle':'-','color':'#0d3e77'})
ax.set(xlim=(lo,hi),ylim=(hi,lo),xlabel='x',ylabel='Depth z')
ax.set_aspect('equal')
import pinosolve as ps
ps.save_figure(fig,'case-G01.png',title='Waves in a layered medium',caption='Wave speeds are 1.5 and 2.5. The source lies in the upper layer at (500, 20).',description='Trace the reflected and transmitted arrivals after the incident wave reaches depth 505. The plot locates the source and the interface.',auto_report=True)
plt.close(fig)
