import numpy as np
import pinosolve as ps
from matplotlib import pyplot as plt

fig, ax = plt.subplots(figsize=(8, 5), layout='constrained')
ax.spines[['top', 'right']].set_visible(False)
ax.tick_params(colors='#415668', labelsize=11)
ax.grid(color='#e0e8eb', linewidth=.8)
ax.set_axisbelow(True)

# Frozen PINN profile at t = 0.29. Columns: position, density, velocity, pressure.
samples = np.array([
    [-2.0, 0.8, 0.83, 1.15],
    [-0.36748415, 0.8, 0.83, 1.15],
    [-0.36748335, 1.78946627, -0.63106727, 4.23853791],
    [-0.22572847, 1.78946627, -0.63106727, 4.23853791],
    [-0.22572767, 2.48217233, -0.63106727, 4.23853791],
    [-0.10006181, 2.48217233, -0.63106727, 4.23853791],
    [-0.10006101, 1.2, -1.75, 1.33],
    [2.0, 1.2, -1.75, 1.33]
])
for y, name, color in zip(samples[:, 1:].T, ['Density', 'Velocity', 'Pressure'],
                          ['#096c78', '#ec633b', '#4458b5']):
    ax.plot(samples[:, 0], y, lw=2.5, color=color, label=name)
ax.set_xlabel('x', fontsize=12)
ax.margins(x=.025, y=.1)
ax.legend(frameon=False, ncol=3, loc='lower center', bbox_to_anchor=(.5, 1))

ps.save_figure(fig, 'case-32.png', auto_report=True,
    title='Asymmetric colliding streams',
    caption='Single-case PINN / Density, velocity and pressure at t = 0.29, γ = 1.5.',
    description='Two shocks enclose a compressed region moving to the left.')
plt.close(fig)
