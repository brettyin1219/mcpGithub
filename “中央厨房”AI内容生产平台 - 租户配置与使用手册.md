## “中央厨房”AI内容生产平台 - 租户配置与使用手册

**版本**: 1.0
**面向用户**: 业务、市场及产品团队
**核心目标**: 无需编写一行代码，通过配置“租户”，即可上线一套全新的AI内容生成服务。

### 1. 欢迎来到“AI中央厨房”

首先，请将我们的平台理解为一个智能的“中央厨房”。

*   **蓝图 (Blueprints)**: 是我们厨房里厨师掌握的**固定菜式**，比如“分析客户需求”、“生成营销海报”。这些能力是通用的、标准化的。
*   **租户 (Tenants)**: 是为您开辟的**独立包厢**。每个包厢都有自己独特的**食材**（客户画像、业务知识）、**装修风格**（品牌信息）和**服务流程**（业务规则）。
*   **配方 (Recipes)**: 是您为包厢选择的**上菜流程**，比如“先上开胃菜（分析客户），再上主菜（生成海报）”。

您的工作，就是精心布置您的“包厢”（配置租户），然后告诉厨房按照哪个“上菜流程”（指定配方）来服务您的客人。

### 2. 实战演练：一步步创建“平安财富理财海报”服务

我们的目标是创建一个名为 `pingan_a2c_financial_planning_poster` 的新服务。

#### 第 1 步：创建您的“独立包厢”（创建新租户）

最快的方式是复制一个业务逻辑最相似的现有租户。我们的目标是`a2c`海报，所以 `citicpru_a2c_poster` 是一个完美的模板。

1.  在文件系统中，找到 `Tenants` 文件夹。
2.  **复制** `citicpru_a2c_poster` 文件夹。
3.  **重命名** 复制出的文件夹为 `pingan_a2c_financial_planning_poster`。

现在，您已经拥有了一个完整的、可以开始配置的独立工作空间。

#### 第 2 步：准备您的“核心食材”（配置 `inputs`）

进入 `pingan_a2c_financial_planning_poster/inputs/` 目录，这里是定义业务灵魂的地方。

##### 2.1 客户画像 (`customer_profiles`)

这里存放您要服务的终端客户信息。

*   **操作**: 删除里面原有的 `.json` 文件，创建一个新的 `customer_wang_xiansheng.json` 文件。
*   **内容示例**:
    ```json
    {
      "customer_id": "CUST_WANG_001",
      "name": "王先生",
      "agent_id": "AGENT_ZHANG_001",
      "profile": {
        "gender": "男",
        "birth_year": 1982,
        "occupation": "互联网公司技术总监",
        "family_status": ["已婚", "育有一子，10岁"],
        "financial_goals": ["子女海外教育金储备", "个人品质养老"],
        "risk_tolerance": "中高",
        "investment_experience": "有股票、基金投资经验，关注前沿科技领域",
        "services_of_interest": ["全球资产配置", "税务规划", "家族信托"],
        "most_worried_scenario": ["通货膨胀导致资产缩水", "孩子留学时费用不足"]
      }
    }
    ```

##### 2.2 业务资产 (`project_inputs`)

这里是AI生成内容时需要参考的所有“背景资料”。

*   **`agent_profile.txt` (AI人设)**: 定义AI生成内容时扮演的角色。
    *   **修改前**:
        ```text
        name: 刘晓红
        expertise: 养老社区专家, 家庭风险规划
        ...
        ```
    *   **修改后 (示例)**:
        ```text
        name: 张经理
        expertise: 认证财富规划师, CFA
        philosophy: 我相信，好的财富规划不是追逐风口，而是穿越周期，为家庭构建坚实的财务护城河。
        story: 我曾帮助一位客户，通过合理的教育金规划，让他的孩子在去年顺利入读了梦想的海外名校，那一刻的成就感，远超任何一份投资回报。
        closing_statement: 期待与您一起，为未来做好今天的准备。
        ```

*   **`brand_profile.txt` (品牌信息)**:
    *   **修改前**: `brand_name: 中信保诚人寿`
    *   **修改后**: `brand_name: 平安财富`

*   **`knowledge_base.txt` (知识库 - 核心！)**: 这是AI能推荐的“服务/产品”清单。
    *   **操作**: 删除原有内容，根据您的业务需求，重新编写。
    *   **格式**: 每个服务之间必须用 `---[分隔符]---` 隔开。
    *   **`配图`字段**: **极其重要！** 这里填写的文件名，**必须**是您稍后会放入 `assets` 文件夹的图片文件名。
    *   **内容示例**:
        ```text
        服务名称：平安财富·全球资产配置
        服务描述：由顶尖投研团队为您量身定制全球化的资产配置方案，分散单一市场风险，捕捉全球增长机遇，实现财富的稳健增值。
        触发关键词：资产增值,风险分散,海外投资,全球视野,财富管理
        配图：svc_global_asset_allocation_01.png
        风格：theme-premium
        
        ---[分隔符]---
        
        服务名称：平安财富·子女教育金规划
        服务描述：结合您的家庭目标与全球顶尖学府的费用增长模型，为您设计一份覆盖K12到高等教育的、专款专用的长期储蓄与投资计划，确保孩子未来的每一步都无后顾之忧。
        触发关键词：子女教育,海外留学,教育储备,长期规划,确定性
        配图：svc_education_fund_01.png
        风格：theme-warm
        ```

*   **`business_rules.txt` (业务规则)**: 这是给AI下达的具体“指令”。
    *   **操作**: 您可以修改其中的文案风格要求。
    *   **修改示例**: 找到 `海报故事风格` 这一行，可以将其修改为：
        > 海报故事风格：【极其重要】故事应当体现出对应服务的专业性和前瞻性，打动客户愿意深入了解。故事的基调是沉稳、专业、值得信赖的，并最终引出{{brand.brand_name}}的解决方案是如何帮助客户实现财务目标的。故事中必须植入“{{brand.brand_name}}”的品牌。

*   **`assets/` (图片文件夹)**:
    *   **操作**: 将您在 `knowledge_base.txt` 中定义的图片（例如 `svc_global_asset_allocation_01.png` 和 `svc_education_fund_01.png`）放入这个文件夹。**确保文件名完全一致！**

#### 第 3 步：配置“上菜流程”（更新测试清单）

您已经把“包厢”装修好了，现在需要告诉“中央厨房”的调度系统，这个新包厢要开始接待客人了。

1.  打开项目根目录下的 `Test_Bench/test_manifest.json` 文件。
2.  在列表中，新增一个指向您新租户的条目。
    *   `tenantId`: 必须是您新创建的租户文件夹名 `pingan_a2c_financial_planning_poster`。
    *   `recipeName`: 选择一个合适的“上菜流程”。对于海报生成场景，`b2c_poster_generation` 是最合适的。
    *   `enabled`: 设置为 `true` 表示启用。

*   **`test_manifest.json` 新增条目示例**:
    ```json
    [
      {
        "tenantId": "pingan_a2c_financial_planning_poster",
        "recipeName": "b2c_poster_generation",
        "enabled": true
      },
      // ... 其他已有的租户配置
    ]
    ```

#### 第 4 步：启动生产线，查看产出！

恭喜您！所有配置已完成。现在，让我们启动全自动生产线。

##### 4.1 生成 JSON 数据

1.  打开终端，**确保您位于 `Test_Bench` 目录下**。
2.  运行以下命令：
    ```bash
    npm run build:all
    ```
3.  这个命令会：
    *   自动清理旧的缓存和日志。
    *   读取 `test_manifest.json`，找到您刚刚配置的新任务。
    *   驱动AI引擎，根据您的配置，为 `customer_wang_xiansheng.json` 生成内容。
4.  **查看产出**: 执行完毕后，您会在 `Tenants/pingan_a2c_financial_planning_poster/outputs/` 目录下看到一个名为 `report_customer_wang_xiansheng.json` 的文件。这包含了AI生成的所有结构化内容。

##### 4.2 渲染可视化报告

1.  继续在 `Test_Bench` 目录下，运行渲染命令：
    ```bash
    npm run render:all
    ```
2.  这个命令会自动扫描所有 `outputs` 目录下的 `.json` 文件，并将它们渲染成图文并茂的 `.html` 报告和 `.png` 海报图片。
3.  **查看最终产出**:
    *   您会在 `outputs` 目录下看到 `report_customer_wang_xiansheng.html` 文件，用浏览器打开即可看到完整的策略报告。
    *   同时，您还会看到AI为您自动生成好的、可以直接下载和使用的海报图片，如 `poster_王先生_1_平安财富·全球资产配置.png`。

### 3. 最佳实践与小贴士

*   **从复制开始**: 永远不要从零创建租户，复制一个最相似的现有租户能保证90%的结构正确性。
*   **文件名是契约**: `knowledge_base.txt` 里的 `配图` 文件名和 `assets` 文件夹里的实际文件名必须**一字不差**，包括大小写和后缀。
*   **规则驱动AI**: `business_rules.txt` 是您指挥AI的“遥控器”，花时间在这里用清晰、无歧义的语言描述您的要求，AI的产出质量会更高。
*   **小步快跑**: 刚开始可以只在一个客户画像上测试，在 `test_manifest.json` 中将其他租户的 `enabled` 设为 `false`，可以大大加快单次构建的速度。
