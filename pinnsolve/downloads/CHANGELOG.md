# PINNSOLVE 0.3.0a1 · Alpha · 2026-12-18

## 这一版改了什么

开发预览版。首次切换请从新安装包运行 install_here.py。更新器支持 a、b、rc 和正式版本的排序。

- 可以把方程、初边值和闭合表达式写在一份定义里。prepare 先检查结构，solve 再计算。省略 variables 时采用 domain 的键顺序，读回时保留原始请求。
- 支持循环依赖、缺失参数和冲突边界声明的检查。兼容原有 equations 和 conditions 写法。
- 背景与扰动可以一次提交。加入全息光学电导率和球对称玻色星的指定结构，修正共转动量耦合符号，使用 80、128、176 三个谱阶排查低阶伪增长模。
- 明确光学频点和径向网格的查询范围。对已保存的定义、背景模型与场文件增加一致性检查。
- 保留默认 CPU、按需资源控制和签名更新。Windows 与 Linux 在部分原有求解路径可选 CUDA。Apple 芯片可试用 MPS，Mac 待真机验证。
- 提供 8 份可编辑的版本输入和中英文手册。Windows x64 CPython 3.11 与 Linux x86_64 Ubuntu WSL CPython 3.12 的安装包各通过 8 组 CPU 后验核对和 22 项异常检查。本轮没有复测 GPU。

## What changed

This is an alpha. Use install_here.py to switch. The updater now orders alpha, beta, release candidate and final versions.

- Define a PDE, initial and boundary data, and closures in one request. Run prepare to inspect it before solving. If variables is absent, domain key order determines coordinates. Reloading preserves the original request.
- Checks cover circular definitions, missing parameters and conflicting boundary declarations. Existing equations and conditions remain supported.
- Solve supported background and perturbation systems together. Optical conductivity uses complex residuals. The boson star solver corrects corotating momentum signs and compares spectral orders 80, 128 and 176 to screen spurious modes. Nonlinear evolution uses finite differences and RK4.
- Queries respect saved frequencies and radial nodes. Reloading checks the definition, background and field files.
- CPU remains the default. Resource limits and signed updates are optional. Selected existing paths retain CUDA on Windows and Linux. Apple silicon MPS is experimental. Mac hardware checks are pending.
- Both Windows x64 CPython 3.11 and Linux x86_64 Ubuntu WSL CPython 3.12 passed eight CPU checks and 22 rejection tests per installed wheel. This run did not retest GPU paths.
