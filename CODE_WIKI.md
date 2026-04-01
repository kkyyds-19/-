# 项目 Code Wiki

## 1. 项目概览

本项目是基于 Cocos Creator 3.4.2 开发的一款 2D 回合制策略游戏，使用 TypeScript 作为开发语言。游戏采用状态机模式管理实体行为，通过事件系统实现模块间通信，具有清晰的架构设计和良好的代码组织。

### 1.1 核心功能

- 玩家角色控制与移动
- 敌人 AI 行为逻辑
- 回合制战斗系统
- 关卡设计与管理
- 碰撞检测与物理交互
- 状态管理与动画系统

## 2. 项目架构

### 2.1 目录结构

```
/assets
├── Base/            # 基础组件和工具类
├── Enums/           # 枚举类型定义
├── Levels/          # 关卡数据
├── Runtime/         # 运行时管理类
├── Scenes/          # 场景文件
├── Scripts/         # 游戏逻辑脚本
│   ├── Player/      # 玩家相关脚本
│   ├── Enemy/       # 敌人相关脚本
│   ├── Scene/       # 场景管理脚本
│   ├── UI/          # UI 相关脚本
│   └── ...          # 其他游戏元素脚本
├── Utils/           # 工具函数
├── animations/      # 动画文件
└── resources/       # 资源文件
```

### 2.2 架构设计

项目采用了模块化、组件化的架构设计，主要包含以下核心模块：

1. **状态机系统**：基于 `StateMachine` 类实现的状态管理系统，用于控制游戏实体的状态切换
2. **事件系统**：基于 `EventManager` 类实现的事件分发系统，用于模块间通信
3. **实体管理**：基于 `EntityManager` 类实现的实体管理系统，统一管理游戏中的实体
4. **资源管理**：基于 `ResourceManager` 类实现的资源加载和管理
5. **关卡管理**：基于 `DateManager` 类实现的关卡数据管理和游戏状态管理

## 3. 核心模块

### 3.1 状态机系统

状态机系统是游戏的核心部分，用于管理游戏实体的各种状态及其转换逻辑。

#### 3.1.1 StateMachine 类

**功能**：定义状态机的基本结构和行为

**关键方法**：
- `init()`: 初始化状态机，注册状态
- `run()`: 运行状态机，处理状态转换逻辑
- `setParames()`: 设置状态参数，触发状态转换
- `resetTrigger()`: 重置触发类型的参数

**位置**：[StateMachine.ts](file:///workspace/assets/Base/StateMachine.ts)

#### 3.1.2 State 类

**功能**：定义单个状态的基本结构和行为

**关键方法**：
- `run()`: 运行当前状态

**位置**：[State.ts](file:///workspace/assets/Base/State.ts)

### 3.2 事件系统

事件系统用于实现模块间的通信，使各个模块能够松耦合地交互。

#### 3.2.1 EventManager 类

**功能**：提供事件的注册、触发和移除功能

**关键方法**：
- `on()`: 注册事件监听器
- `off()`: 移除事件监听器
- `emit()`: 触发事件

**位置**：[EventManager.ts](file:///workspace/assets/Runtime/EventManager.ts)

### 3.3 实体管理

实体管理系统用于统一管理游戏中的各种实体，如玩家、敌人、道具等。

#### 3.3.1 EntityManager 类

**功能**：定义实体的基本属性和行为

**关键属性**：
- `id`: 实体唯一标识
- `x, y`: 实体坐标
- `direction`: 实体朝向
- `state`: 实体状态
- `type`: 实体类型

**位置**：[EntityManager.ts](file:///workspace/assets/Base/EntityManager.ts)

#### 3.3.2 PlayerManager 类

**功能**：管理玩家实体的行为和状态

**关键方法**：
- `init()`: 初始化玩家
- `inputHandle()`: 处理玩家输入
- `move()`: 移动玩家
- `willAtttack()`: 攻击判定
- `willBlock()`: 碰撞检测

**位置**：[PlayerManager.ts](file:///workspace/assets/Scripts/Player/PlayerManager.ts)

#### 3.3.3 EnemyManager 类

**功能**：管理敌人实体的行为和状态

**关键方法**：
- `init()`: 初始化敌人
- `onChangeDirection()`: 根据玩家位置调整敌人朝向
- `onDead()`: 处理敌人死亡

**位置**：[EnemyManager.ts](file:///workspace/assets/Base/EnemyManager.ts)

### 3.4 关卡管理

关卡管理系统用于管理游戏关卡数据和游戏状态。

#### 3.4.1 DateManager 类

**功能**：管理游戏数据和状态

**关键属性**：
- `player`: 玩家实体
- `enemies`: 敌人实体数组
- `door`: 门实体
- `tileInfo`: 地图瓦片信息

**关键方法**：
- `init()`: 初始化游戏数据
- `saveStep()`: 保存游戏步骤

**位置**：[DateManager.ts](file:///workspace/assets/Runtime/DateManager.ts)

### 3.5 资源管理

资源管理系统用于加载和管理游戏资源。

#### 3.5.1 ResourceManager 类

**功能**：加载和管理游戏资源

**关键方法**：
- `loadDir()`: 加载目录资源
- `loadRes()`: 加载单个资源

**位置**：[ResourceManager.ts](file:///workspace/assets/Runtime/ResourceManager.ts)

## 4. 关键类与函数

### 4.1 核心类

#### 4.1.1 StateMachine 类

**用途**：状态机基类，所有实体的状态机都继承自此类

**关键参数**：
- `params`: 状态参数映射
- `starteMachines`: 状态映射
- `animationComponent`: 动画组件

**关键方法**：
- `getParames(paramsName)`: 获取状态参数
- `setParames(paramsName, value)`: 设置状态参数并触发状态转换
- `run()`: 运行状态机逻辑

#### 4.1.2 PlayerManager 类

**用途**：管理玩家实体的行为和状态

**关键参数**：
- `tragetX, tragetY`: 目标位置坐标
- `isMoving`: 是否正在移动
- `speed`: 移动速度

**关键方法**：
- `inputHandle(inputDirection)`: 处理玩家输入
- `move(inputDirection)`: 移动玩家
- `willAtttack(inputDirection)`: 攻击判定
- `willBlock(inputDirection)`: 碰撞检测

#### 4.1.3 EnemyManager 类

**用途**：管理敌人实体的行为和状态

**关键方法**：
- `onChangeDirection()`: 根据玩家位置调整敌人朝向
- `onDead(id)`: 处理敌人死亡

#### 4.1.4 EventManager 类

**用途**：事件管理器，实现模块间通信

**关键方法**：
- `on(eventName, callback, target)`: 注册事件监听器
- `off(eventName, callback, target)`: 移除事件监听器
- `emit(eventName, ...args)`: 触发事件

### 4.2 核心函数

#### 4.2.1 getInitParmesTrigger()

**用途**：获取触发类型的初始参数

**返回值**：包含类型和初始值的参数对象

**位置**：[StateMachine.ts](file:///workspace/assets/Base/StateMachine.ts)

#### 4.2.2 getInitParmesNumber()

**用途**：获取数值类型的初始参数

**返回值**：包含类型和初始值的参数对象

**位置**：[StateMachine.ts](file:///workspace/assets/Base/StateMachine.ts)

## 5. 依赖关系

### 5.1 模块依赖

| 模块 | 依赖模块 | 用途 |
|------|----------|------|
| PlayerManager | EventManager, DateManager, EntityManager | 处理玩家输入和行为 |
| EnemyManager | EventManager, DateManager, EntityManager | 处理敌人行为和AI |
| StateMachine | EventManager | 处理状态转换和动画 |
| EventManager | - | 事件分发和管理 |
| DateManager | - | 游戏数据和状态管理 |

### 5.2 技术依赖

| 依赖 | 版本 | 用途 |
|------|------|------|
| TypeScript | ^4.0.5 | 开发语言 |
| ESLint | ^7.32.0 | 代码质量检查 |
| Prettier | ^2.2.1 | 代码格式化 |
| Cocos Creator | 3.4.2 | 游戏引擎 |

## 6. 项目运行方式

### 6.1 开发环境设置

1. 安装 Cocos Creator 3.4.2
2. 克隆项目到本地
3. 打开 Cocos Creator，导入项目
4. 安装依赖：`npm install`

### 6.2 开发命令

- 代码检查和格式化：`npm run lint`

### 6.3 构建与发布

1. 在 Cocos Creator 中，选择 "项目" -> "构建发布"
2. 选择目标平台（Web、iOS、Android等）
3. 配置构建选项
4. 点击 "构建" 按钮
5. 构建完成后，发布到目标平台

## 7. 游戏机制

### 7.1 玩家控制

- **移动**：通过方向键或虚拟摇杆控制玩家移动
- **转向**：通过特定按钮控制玩家转向
- **攻击**：通过攻击按钮或特定方向输入攻击敌人
- **防御**：当玩家尝试移动到障碍物时，会进入防御状态

### 7.2 敌人行为

- **朝向**：敌人会根据玩家位置自动调整朝向
- **死亡**：当玩家攻击敌人时，敌人会进入死亡状态

### 7.3 关卡系统

- 每个关卡包含地图信息、玩家初始位置、敌人位置和门的位置
- 玩家需要击败所有敌人并到达门的位置才能通关

### 7.4 碰撞检测

- 玩家与墙壁的碰撞检测
- 玩家与敌人的碰撞检测
- 玩家与门的碰撞检测

## 8. 代码规范

项目使用 ESLint 和 Prettier 进行代码质量检查和格式化，确保代码风格一致。

### 8.1 命名规范

- 类名：使用 PascalCase（如 `PlayerManager`）
- 方法名：使用 camelCase（如 `inputHandle`）
- 变量名：使用 camelCase（如 `tragetX`）
- 常量名：使用全大写加下划线（如 `ENTITY_TYPE_ENUM`）

### 8.2 代码风格

- 使用 4 个空格进行缩进
- 每行代码长度不超过 120 个字符
- 使用单引号表示字符串
- 大括号使用 K&R 风格

## 9. 扩展与定制

### 9.1 添加新实体

1. 创建新的实体管理器类，继承自 `EntityManager`
2. 创建新的状态机类，继承自 `StateMachine`
3. 实现实体的特定行为和状态
4. 在关卡数据中添加新实体的配置

### 9.2 添加新关卡

1. 在 `Levels` 目录中创建新的关卡文件
2. 定义关卡的地图信息、玩家位置、敌人位置和门的位置
3. 在 `index.ts` 中导出新关卡

### 9.3 添加新功能

1. 分析功能需求
2. 确定功能所属的模块
3. 实现功能代码
4. 添加相应的事件和状态管理

## 10. 故障排除

### 10.1 常见问题

1. **状态机不工作**：检查状态机的 `init()` 方法是否正确注册了所有状态
2. **碰撞检测失败**：检查 `willBlock()` 方法的逻辑是否正确
3. **敌人不转向**：检查 `onChangeDirection()` 方法是否正确实现
4. **动画不播放**：检查动画组件是否正确绑定，状态是否正确设置

### 10.2 调试技巧

1. 使用 Cocos Creator 的调试工具查看实体状态和属性
2. 在关键位置添加日志输出，跟踪代码执行流程
3. 使用 ESLint 检查代码质量和潜在问题

## 11. 总结

本项目是一个基于 Cocos Creator 3.4.2 的 2D 回合制策略游戏，采用了模块化、组件化的架构设计。通过状态机系统管理实体行为，通过事件系统实现模块间通信，通过实体管理系统统一管理游戏实体，具有清晰的架构和良好的代码组织。

项目的核心功能包括玩家控制、敌人 AI、回合制战斗、关卡管理和碰撞检测等，为玩家提供了一个有趣的游戏体验。

通过本 Wiki 文档，开发者可以快速了解项目的架构设计、核心模块、关键类与函数、依赖关系以及运行方式，从而更好地参与项目开发和扩展。