# PINNSOLVE 0.2.0rc4

面向理论物理与流体力学的本地 Python 求解库。Windows x64 提供独立运行时。macOS 两种架构待测试，Linux x64 已在 Ubuntu（WSL）验证 CPU 与 CUDA 求解。

[GitHub 独立仓库](https://github.com/Lyc-yeye/PINNSOLVE) · [项目主页](https://lyc-yeye.github.io/pinnsolve/) · [算例馆](https://lyc-yeye.github.io/pinnsolve/gallery.html) · [三维剖切](https://lyc-yeye.github.io/pinnsolve/flow.html) · [涡流和方腔](https://lyc-yeye.github.io/pinnsolve/vortices.html) · [激波反射](https://lyc-yeye.github.io/pinnsolve/mach.html) · [English](https://lyc-yeye.github.io/pinnsolve/en.html) · [中文指南](https://lyc-yeye.github.io/pinnsolve/downloads/guide.pdf)

[User guide (English)](https://lyc-yeye.github.io/pinnsolve/downloads/guide-en.pdf) · [中文手册](https://lyc-yeye.github.io/pinnsolve/downloads/guide.pdf)

## Mac GPU 体验版 · 待真机测试

[下载 Mac 独立包](https://lyc-yeye.github.io/pinnsolve/downloads/PINNSOLVE-Mac-MPS-preview.zip) · [Mac setup in English](https://lyc-yeye.github.io/pinnsolve/downloads/guide-en.pdf#page=9)

解压进入 PINNSOLVE-Mac。Apple 芯片运行 `python3 mac_check.py --mps`，Intel 运行 `python3 mac_check.py`。程序会新建独立环境，测试结果写入本地 report.json。常规 Mac 合并包仍是 CPU 版。

## macOS 与 Linux 预览版

[下载合并 ZIP](https://lyc-yeye.github.io/pinnsolve/downloads/PINNSOLVE-0.2.0rc4-macOS-Linux-preview.zip) · [校验清单](https://lyc-yeye.github.io/pinnsolve/downloads/SHA256SUMS.txt)

| 平台 | 状态 | 单独下载 |
| --- | --- | --- |
| macOS 11+ · Apple Silicon | **待测试** | [arm64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc4-cp311-abi3-macosx_11_0_arm64.whl) |
| macOS 11+ · Intel | **待测试** | [x86_64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc4-cp311-abi3-macosx_11_0_x86_64.whl) |
| Linux x86_64 · glibc 2.17+ | Ubuntu（WSL）Python 3.12.3 已验证 7 份旧模型与 2 组新求解 | [x86_64 wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc4-cp311-abi3-manylinux_2_17_x86_64.whl) |

合并包解压后进入 PINNSOLVE-preview 目录，运行 `python3 install_here.py`。脚本按当前解释器的架构选择 wheel。需要标准 64 位 CPython 3.11+（启用 GIL）和 pip。缺少 NumPy 或 SciPy 时需要联网安装依赖。Mac 尚未真机验证，Linux 的验证范围见更新日志。

## Linux 服务器快速开始

在已分配 NVIDIA 显卡的计算节点进入解压目录。安装后可在项目 Python 中直接使用下方的同一套 API。

```sh
python3 install_here.py
python3 check_install.py
python3 04_device.py --device cuda
```

Linux 通过驱动的 libcuda.so.1 运行预编译内核，无需另装 CUDA Toolkit 或 cuBLAS。保留调度器设置的 CUDA_VISIBLE_DEVICES，默认用第一张可见卡。GPU 作业请使用调度器管理内存，省略 memory_mib。成功后检查模型目录的 cuda_fit.json。

Ubuntu（WSL）与 RTX 3060 Laptop 上，热方程、球对称 Poisson、Couette 和顶盖方腔 Re=100 均通过独立核对。前三组可选 GPU 预测。A100、H100、原生服务器和其他 GPU 尚待实测。详见[服务器手册第 8 页](https://lyc-yeye.github.io/pinnsolve/downloads/guide.pdf#page=8)。

## Windows x64 快速开始

Windows 版适用于 64 位 Python 3.11+，rc3 已验证 3.11 至 3.15 安装和核心加载，rc4 在 3.11.9 实测。

[完整安装包](https://lyc-yeye.github.io/pinnsolve/downloads/PINNSOLVE-0.2.0rc4-Windows-x64.zip) 包含离线 wheel、安装脚本、PDF 和四个示例。可通过 [SHA256 清单](https://lyc-yeye.github.io/pinnsolve/downloads/SHA256SUMS.txt) 核对文件。请从本站下载，避免从其他索引安装同名项目。

完整解压后，在该目录使用平时的 Python 执行以下命令。

```powershell
python install_here.py
python 01_heat.py
```

已有 Python 和 pip 的使用者也可单独下载 [wheel](https://lyc-yeye.github.io/pinnsolve/downloads/pinnsolve-0.2.0rc4-py3-none-win_amd64.whl)，然后在其所在目录安装。

```powershell
python -m pip install --no-index --no-deps ./pinnsolve-0.2.0rc4-py3-none-win_amd64.whl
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


## 选择求解设备

默认 CPU，无需 CUDA。Windows x64 的同一安装包支持在部分模型中用 GPU 训练与求解。已验证环境为 RTX 3060 Laptop、CUDA 12.8。请安装 CUDA 12 与 cuBLAS 并设置 CUDA_PATH。顶盖方腔的内核针对 sm_86 编译，其他架构未验证。

```python
import pinnsolve as ps
problem = ps.example("couette")
model = ps.solve(problem, device="cuda")
print(model.predict([[0.5, 0.2]]))
```

不传 device 或传 "cpu" 使用默认 CPU。GPU 求解不要求 GPU 查询。Couette 可以独立选择 model.predict(points, device="cuda")，方腔请使用默认 CPU 查询。静态极小面仍用 CPU 求解。未支持的 CUDA 请求会报错。Linux x86_64 支持 CUDA，Mac 常规版用 CPU，独立体验版加入了 Apple 芯片的 MPS 支持，待真机测试。

```sh
python 04_device.py
python 04_device.py --device cuda --case lid
python solve_local.py my_case.json --device cuda
```

Windows 上三组配对测试各重复三次，CPU 使用单线程 BLAS。方腔中位耗时从 3.91 秒降至 2.80 秒，最大逐场相对误差 0.1683%。这是本机测量结果。详细设置与范围见[手册第 6 页](https://lyc-yeye.github.io/pinnsolve/downloads/guide.pdf#page=6)。

**CUDA 排查**　GPU 训练也要用主机内存。我们在 Windows 复测 Couette 流时，整个作业可用的主机内存约为 550–610 MiB，曾出现 cuBLAS 调用失败。这个区间只描述一次测试环境，不能据此推算通用最低配置。若遇到类似错误，请检查主机可用内存、作业调度器的配额和显存，或选用默认 CPU 并指定新的输出目录。安装包默认不设置这个配额。

## 资源与升级

默认继承用户资源设置。可用 `with ps.resources(threads=1, serial=True):` 对指定代码限流。求解和预测的设备分别设置，均默认使用 CPU。首次升级请下载 rc4。自动升级和兼容范围见 [更新日志](https://lyc-yeye.github.io/pinnsolve/downloads/CHANGELOG.md)。
