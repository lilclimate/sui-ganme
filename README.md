# Sui 链石头剪刀布游戏

这是一个基于 Sui 区块链的简单链游示例，包含以下模块：

- **Move 合约**：位于 `contracts/`，提供石头剪刀布逻辑。
- **Koa + MongoDB 服务端**：位于 `server/`，提供基础 API。
- **React Native H5 客户端**：位于 `client/`，使用 `react-native-web` 渲染。

## 运行测试

由于此项目仅为示例，测试脚本仅输出提示：

```bash
cd server && npm test
cd client && npm test
```

Move 合约编译需要安装 `sui` CLI：

```bash
cd contracts && sui move build
```
