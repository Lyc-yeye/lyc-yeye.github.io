# PINNSOLVE 0.2.0rc4 更新日志

## Mac 独立体验版 0.2.0rc4+mac.1

Apple 芯片新增可选 `device="mps"`，Intel 使用 CPU。两种架构均待真机测试。独立 ZIP 提供隔离安装与本地报告，未加入常规自动更新通道。网站提供中英文手册，第 9 页介绍 Mac 验收。下表为常规 rc4 的设备支持情况。

## 默认 CPU，可选 CUDA

Windows x64 和 Linux x86_64 均可选择 CUDA。已有脚本无需修改。Windows 自带运行时。使用 CPU 时不需要 NVIDIA 显卡或 CUDA。选择 CUDA 时，支持的训练分支将部分矩阵运算交给 GPU。CPU 仍负责特征构造、残差、部分分解、线搜索和输出。

```python
import pinnsolve as ps

problem = ps.example("couette")
cpu_model = ps.solve(problem)
gpu_model = ps.solve(problem, device="cuda")

# 查询设备独立选择，默认用 CPU
print(gpu_model.predict([[0.5, 0.2]]))
print(gpu_model.predict([[0.5, 0.2]], device="cuda"))
```

| 输入或功能 | Windows x64 | Linux x86_64 | macOS |
|---|---|---|---|
| 默认求解 | CPU | CPU | CPU，待真机测试 |
| CUDA 训练与求解 | 部分模型，实验性 | 部分模型，实验性 | 未开放 |
| CUDA 预测 | 部分特征模型 | 部分特征模型 | 未开放 |

- 本机测试使用 64 位 CPython 3.11.9、RTX 3060 Laptop 6 GiB 和 CUDA 12.8。Windows 的 CUDA 路径需要 CUDA 12、cuBLAS 和正确的 CUDA_PATH。顶盖方腔的双精度内核针对 sm_86 编译，其他显卡型号未确认。
- 标量稠密最小二乘要求矩阵列数不超过行数且具有足够数值秩。球对称 Poisson 和 Couette 流可选 CUDA 训练与预测。对已支持的方腔结构可用 CUDA 求解，随后用默认 CPU 查询。静态极小面等其他问题请保持 CPU 方式。
- 设备不可见、结构不支持、驱动或库不匹配时，显式 CUDA 请求会报错。可改回 CPU 后重新运行。GPU 求解同样需要主机内存。成功的 CUDA 求解会在模型目录写入 cuda_fit.json。
- Windows 和 Linux 合并包均提供 04_device.py。solve_local.py 现在接受 --device 和 --output，默认设置不变。使用新输出目录，避免覆盖已有模型。

```sh
python 04_device.py
python 04_device.py --device cuda
python 04_device.py --device cuda --case lid
python solve_local.py my_case.json --device cuda
```

### Windows 本机 CPU 与 GPU 配对实测

| 问题 | CPU 中位秒 | CUDA 中位秒 | CPU 耗时 / CUDA 耗时 | CUDA 最大逐场相对 L² |
|---|---:|---:|---:|---:|
| 球对称 Poisson | 1.079 | 0.848 | 1.27 倍 | 1.98 × 10⁻¹⁶ |
| 非稳态 Couette | 1.068 | 1.050 | 1.02 倍 | 4.11 × 10⁻¹⁶ |
| 顶盖方腔 Re=100 | 3.906 | 2.801 | 1.39 倍 | 0.1683% |

同一构建、同一输入、双精度，CPU 的 BLAS 设为单线程。每题分别做 3 轮 CPU 与 GPU 从零求解，共 9 对。计时包含进程启动、依赖加载、训练与输出，止于 solve 返回。用 CPU 重载模型，在同一组点上核对解析解或独立差分参考。9 对均通过，预测的最大绝对差为 5.06 × 10⁻¹⁵。Couette 耗时接近，其他设备、问题规模和线程配置下的性能可能不同。

## Linux 服务器上的 CUDA

合并包解压后，在 PINNSOLVE-preview 目录中用项目的 Python 安装。单独下载 wheel 时，在其所在目录运行 `python3 -m pip install ./pinnsolve-0.2.0rc4-cp311-abi3-manylinux_2_17_x86_64.whl`。以下命令使用合并包内的脚本。

```sh
python3 install_here.py
python3 check_install.py
nvidia-smi
python3 04_device.py --device cuda
python3 04_device.py --device cuda --case lid
python3 solve_local.py my_problem.json --device cuda
```

```python
import pinnsolve as ps
problem = ps.example("couette")
model = ps.solve(problem, device="cuda")
print(model.directory / "cuda_fit.json")
print(model.predict([[0.5, 0.2]]))
```

- 在分配了 NVIDIA GPU 的计算节点运行。默认 `ps.solve(problem)` 用 CPU。显式 CUDA 使用进程可见的第一张卡，每个求解进程单卡运行。保留调度器的 `CUDA_VISIBLE_DEVICES` 设置。多作业请分开输出目录。
- Linux x86_64 版本用驱动提供的 `libcuda.so.1`，内含预编译的双精度 CUDA 内核。GPU 路径不要求另装 CUDA Toolkit、cuBLAS 或 PyTorch。系统需有能加载这些二进制的 NVIDIA 驱动。容器内需能访问分配的 GPU 和驱动库。
- 已编译 sm_70、75、80、86、89、90、100、120。实测为 Ubuntu（WSL）、CPython 3.12.3、RTX 3060 Laptop（sm_86）。原生服务器、A100、H100 与其他显卡仍待真机验收。不支持 AMD GPU、多卡联合训练和 Linux ARM。
- GPU 执行支持的稠密最小二乘 QR 分解、方腔矩阵构造与分块更新。CPU 仍参与特征、残差、回代和验收。仅支持行数不少于列数、数值满列秩的稠密最小二乘。单轮显式设备缓冲区合计上限为 256 MiB，不含驱动和上下文。方程、设备或显存不满足要求时会报错。如需 CPU，请重新指定输出目录并去掉 CUDA 参数。
- 可通过 `ps.resources(threads=1, serial=True)` 限制线程和本用户自愿排队的作业。Linux 的 `memory_mib` 通过虚拟地址空间限制 CPU 进程，CUDA 任务请省略该参数并用调度器限制实际内存。默认不强制全局排队，不覆盖集群的设备分配。
- 成功求解后，模型目录中的 `cuda_fit.json` 记录设备、内核版本与实际计算步骤。查询默认用 CPU。热方程、球对称 Poisson 和 Couette 流也可使用 `model.predict(points, device="cuda")`。方腔流请用默认 CPU 查询。

| Linux CUDA 验收 | 核对点数 | 最大逐场相对 L² 误差 |
|---|---:|---:|
| 热方程 | 1,089 | 2.62 × 10⁻¹⁶ |
| 球对称 Poisson | 601 | 1.92 × 10⁻¹⁶ |
| 非稳态 Couette | 2,145 | 2.97 × 10⁻¹⁶ |
| 顶盖方腔 Re=100 | 2,560 | 0.1683% |

前三组逐点核对解析解，重载模型后比较 GPU 和 CPU 预测，最大绝对差 1.11 × 10⁻¹⁵。方腔用独立差分参考，消除压力常数后计算内部点误差，另检验壁面速度。以上均是精度验证，未测服务器加速比。

## 资源由使用者选择

默认不再自动调用项目目录下的限流脚本，不强制 768 MiB、全局串行、单线程或隐藏 GPU。继承操作系统、作业调度器与父进程设置。若已主动配置 PINNSOLVE_LIMITER 或传入 limiter，仍按指定脚本运行。默认求解超时为 1800 秒，预测为 900 秒，未使用外部限制器时可传 timeout=None。

```python
import pinnsolve as ps
problem = ps.example("couette")
with ps.resources(threads=1, memory_mib=1024, serial=True):
    model = ps.solve(problem)
    print(model.predict([[0.5, 0.2]]))
```

限制只在 with 块内生效。threads 控制 BLAS 等线程，serial 对主动参加的本用户任务排队。memory_mib 是每个求解或预测子进程的上限，Windows 按提交内存，Linux CPU 按虚拟地址空间。Linux CUDA 请省略 memory_mib，使用调度器。macOS 请省略 memory_mib，内存由系统或调度器管理。默认并行时请使用不同的输出目录。

## 可选自动更新

默认导入、求解和预测均可离线。使用更新功能需先在同一解释器安装 cryptography 42 或更新版本。关闭其他使用同一安装目录的长任务后，在自己可写的独立 Python 环境执行。

```sh
python -m pip install "cryptography>=42"
python -m pinnsolve.update
python -m pinnsolve.update --apply
python -m pinnsolve.update --run 01_heat.py
```

依次为安装可选依赖、只检查、立即更新、每次启动指定脚本前自动检查并升级。自动模式仅对通过 --run 启动的脚本生效。只使用本项目预览通道，核对 Ed25519 签名、版本、目标平台与 SHA-256，安装时不从索引获取依赖。网络不可用时自动模式使用本地版本，签名或哈希不符则停止。可使用旧版完整安装包手动回退。rc3 用户需手工升级一次。

## 范围

Linux rc3 实测 7/8，二维非稳态 Taylor–Green 涡暂未支持。Mac 两种架构等待真机验收。算例回放不代表所有历史方程均可直接求解。训练源码不随包分发。

## 本次验证

- Windows x64，CPython 3.11.9，Couette 求解及 2,145 点预测通过。RTX 3060 Laptop 运行 5 批 cuBLAS 双精度矩阵乘法，预测与 CPU 最大绝对差 6.66 × 10⁻¹⁶，与解析解的相对 L² 误差为 2.05 × 10⁻¹⁵。此处未做速度对比。
- Ubuntu 经 WSL 运行，CPython 3.12.3。rc4 重载了 rc3 验收通过的 7 个模型，并从头求解极小面与 Couette 流，逐点核对原输出。Linux CUDA 实测数据见上表。
- 原 Linux rc3 验收覆盖相对论恒星、静态极小面、球对称 Poisson、Couette 流、顶盖方腔流、Kovasznay 流、通道流与 Taylor–Green 涡。前七组通过，最后一组缺少二维非稳态多场求解后端。
- 用本地签名清单和隔离 Python 环境验证升级流程。签名或文件被改动时拒绝安装。首次升级请直接下载 rc4，旧版没有此命令。
