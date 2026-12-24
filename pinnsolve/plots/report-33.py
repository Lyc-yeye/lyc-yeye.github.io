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
    [-2.0, 1.17, 1.7, 1.8],
    [0.05173702, 1.17, 1.7, 1.8],
    [0.05173782, 2.27034126, 0.60037915, 4.71900969],
    [0.1920451, 2.27034126, 0.60037915, 4.71900969],
    [0.1920459, 5.04072843, 0.60037915, 4.71900969],
    [0.26221943, 5.04072843, 0.60037915, 4.71900969],
    [0.26222023, 1.5, -0.78, 0.65],
    [2.0, 1.5, -0.78, 0.65]
])
for y, name, color in zip(samples[:, 1:].T, ['Density', 'Velocity', 'Pressure'],
                          ['#096c78', '#ec633b', '#4458b5']):
    ax.plot(samples[:, 0], y, lw=2.5, color=color, label=name)
ax.set_xlabel('x', fontsize=12)
ax.margins(x=.025, y=.1)
ax.legend(frameon=False, ncol=3, loc='lower center', bbox_to_anchor=(.5, 1))

ps.save_figure(fig, 'case-33.png', auto_report=True,
    title='Offset colliding streams',
    caption='Single-case PINN / Density, velocity and pressure at t = 0.29, γ = 1.4.',
    description='The initial jump lies to the right of the origin. Pressure and velocity match across the contact, while density changes.')
plt.close(fig)
