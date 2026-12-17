# PINNSOLVE 0.2.0rc3

面向理论物理与流体力学的本地 Python 求解库。Windows x64 提供独立运行时。macOS 两种架构待测试，Linux x64 已验证安装和导入，数值求解待测试。

[GitHub 独立仓库](https://github.com/Lyc-yeye/PINNSOLVE) · [项目主页](https://lyc-yeye.github.io/pinnsolve/) · [算例馆](https://lyc-yeye.github.io/pinnsolve/gallery.html) · [三维剖切](https://lyc-yeye.github.io/pinnsolve/flow.html) · [涡流和方腔](https://lyc-yeye.github.io/pinnsolve/vortices.html) · [激波反射](https://lyc-yeye.github.io/pinnsolve/mach.html) · [English](https://lyc-yeye.github.io/pinnsolve/en.html) · [中文指南](https://lyc-yeye.github.io/pinnsolve/downloads/guide.pdf)

## macOS 与 Linux 预览版

[下载合并 ZIP](https://lyc-yeye.github.io/pinnsolve/downloads/PINNSOLVE-0.2.0rc3-macOS-Linux-preview.zip) · [校验清单](https://lyc-yeye.github.io/pinnsolve/downloads/SHA256SUMS.txt)

| 平台 | 状态 | 单独下载 |
| --- | --- | --- |
| macOS 11+ · Apple Silicon | **待测试** | [arm64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc3-cp311-abi3-macosx_11_0_arm64.whl) |
| macOS 11+ · Intel | **待测试** | [x86_64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc3-cp311-abi3-macosx_11_0_x86_64.whl) |
| Linux x86_64 · glibc 2.17+ | Ubuntu（WSL）Python 3.12.3 已验证安装和导入，求解待测试 | [x86_64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc3-cp311-abi3-manylinux_2_17_x86_64.whl) |

合并包解压后进入 PINNSOLVE-preview 目录，运行 `python3 install_here.py`。脚本按当前解释器的架构选择 wheel。需要标准 64 位 CPython 3.11+（启用 GIL）和 pip。缺少 NumPy 或 SciPy 时需要联网安装依赖。Mac 尚未真机验证，所有移植版均未完成数值验收。

## Windows x64 快速开始

Windows 版适用于 64 位 Python 3.11+，3.11 至 3.15 已验证安装和核心加载。

[完整安装包](https://lyc-yeye.github.io/pinnsolve/downloads/PINNSOLVE-0.2.0rc3-Windows-x64.zip) 包含离线 wheel、安装脚本、PDF 和三个示例。可通过 [SHA256 清单](https://lyc-yeye.github.io/pinnsolve/downloads/SHA256SUMS.txt) 核对文件。请从本站下载，避免从其他索引安装同名项目。

完整解压后，在该目录使用平时的 Python 执行以下命令。

```powershell
python install_here.py
python 01_heat.py
```

已有 Python 和 pip 的使用者也可单独下载 [wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc3-1-py3-none-win_amd64.whl)，然后在其所在目录安装。

```powershell
python -m pip install --no-index --no-deps ./pinnsolve-0.2.0rc3-1-py3-none-win_amd64.whl
```

## 本地使用

```python
import pinnsolve as ps

problem = ps.fm.example("couette")
model = ps.solve(problem)
print(model.converged, model.predictions)
print(model.predict([[0.5, 0.2]]))
```

可用 `ps.tp.example("rt")` 获取理论物理示例。自定义 PDE 请参考指南和包内的 `01_heat.py`。收敛标记只反映内部检查，使用结果前请独立核验。历史算例馆的 56 条记录包含参数变体和多种观测量，部分历史方法未随本版发布。网站只提供下载和结果回放，求解在本机完成。

## 合作

欢迎材料力学、石油工程、地球物理及其他领域的研究者提供公开基准、方程和可复现的验证方案。联系 [yeye](https://lyc-yeye.github.io/) · [liysh96@mail2.sysu.edu.cn](mailto:liysh96@mail2.sysu.edu.cn)。

© 2026 PINNSOLVE。保留所有权利。允许下载并在本地使用，请勿再分发或转授权。第三方组件保留各自许可。
