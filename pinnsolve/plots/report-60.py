import numpy as np
import pinosolve as ps
from matplotlib import pyplot as plt

fig, ax = plt.subplots(figsize=(8, 5), layout='constrained')
ax.spines[['top', 'right']].set_visible(False)
ax.tick_params(colors='#415668', labelsize=11)
ax.grid(color='#e0e8eb', linewidth=.8)
ax.set_axisbelow(True)

omega=np.array([0.03, 0.1, 0.5, 1.0, 2.0, 5.0, 12.0])
sigma=np.array([[0.04515283101353895, 36.4773812104143], [0.04567161646495865, 10.907545607580388], [0.06052473771571931, 1.9900488948601696], [0.12258067671377271, 0.6788272661152109], [0.5624108574856868, -0.21911580031040614], [1.0195371945832599, -0.010687708844861971], [1.0003748365392335, 9.412212431480839e-07]])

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

ps.save_figure(fig, 'case-60.png', auto_report=True,
    title='Holographic conductivity · q = 2',
    caption='Registered single-case output / Complex conductivity at seven prescribed frequencies on a log axis.',
    description='The imaginary part grows at low frequencies. Lines connect the seven sampled values of each component.')
plt.close(fig)
