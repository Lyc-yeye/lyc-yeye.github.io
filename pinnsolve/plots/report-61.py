import numpy as np
import pinosolve as ps
from matplotlib import pyplot as plt

fig, ax = plt.subplots(figsize=(8, 5), layout='constrained')
ax.spines[['top', 'right']].set_visible(False)
ax.tick_params(colors='#415668', labelsize=11)
ax.grid(color='#e0e8eb', linewidth=.8)
ax.set_axisbelow(True)

omega=np.array([0.03, 0.1, 0.5, 1.0, 2.0, 5.0, 12.0])
sigma=np.array([[0.11216500078349334, 32.10934228084523], [0.11300246257454938, 9.595419901420795], [0.13623599671654285, 1.7205353388241544], [0.22256270148544444, 0.5473930744437423], [0.6581718535974657, -0.18525750149958975], [1.0151746124202685, -0.010617017145251583], [1.0003566518189455, -1.3167089627577383e-05]])

for y, label, color in zip(sigma.T, [r'Re $\sigma$', r'Im $\sigma$'],
                            ['#096c78', '#ec633b']):
    ax.plot(omega, y, color=color, linewidth=2.6, marker='o',
            markersize=8, markeredgecolor='white', markeredgewidth=1.1,
            solid_capstyle='round', label=label)
ax.set_xscale('log')
ax.set_xlabel(r'Frequency $\omega$', fontsize=12)
ax.set_ylabel('Conductivity', fontsize=12)
ax.margins(x=.045, y=.07)
ax.legend(frameon=False, fontsize=12, loc='upper right')

ps.save_figure(fig, 'case-61.png', auto_report=True,
    title='Holographic conductivity · q = 4',
    caption='Registered single-case output / Complex conductivity at seven prescribed frequencies on a log axis.',
    description='The imaginary part grows at low frequencies. Lines connect the seven sampled values of each component.')
plt.close(fig)
