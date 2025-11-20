# “求真引擎” (LLM_Projects) 内容工厂 API v1.0

**版本:** 1.0
**状态:** **定稿**
**首席架构师:** Gemini

## 1. 核心设计哲学

本API旨在为所有上游业务系统（如`Haolabao`）提供一个**标准、异步、基于任务（Job-based）**的内容生成接口。

- **业务大脑 vs. 认知核心**：调用方（`Haolabao`）是“业务大脑”，负责客户管理、策略制定，决定**“做什么”**和**“何时做”**。本API（`LLM_Projects`）是“认知核心”，负责执行复杂的语言任务，定义**“如何思考”**和**“如何表达”**。
- **异步解耦**：所有内容生成任务都是资源密集型的，因此API采用异步模式。调用方提交任务后立即获得`job_id`，并通过`callback`机制接收最终结果。
- **租户隔离**：通过`tenant_id`实现严格的业务隔离。每个租户拥有自己独立的提示词、知识库和业务规则，确保AI产出的内容符合特定业务场景的需求。

## 2. 核心工作流

下图展示了从`Haolabao`发起一个海报生成任务，到最终接收到结果的完整生命周期。

```mermaid
sequenceDiagram
    participant Haolabao as Haolabao业务系统
    participant API as 求真引擎API网关
    participant Queue as 消息队列
    participant Worker as 求真引擎Worker
    participant Callback as Haolabao回调端点

    Haolabao ->> +API: 1. POST /v1/jobs 提交内容生成任务
    API -->> -Haolabao: 2. 202 Accepted 返回job_id
    API ->> +Queue: 3. 将任务推入队列

    Worker ->> +Queue: 4. 从队列中获取任务
    Worker ->> Worker: 5. 执行任务，动态渲染Prompt
    Worker -->> -Queue: 6. 任务完成

    Worker ->> +Callback: 7. POST /callback 发送最终结果
    Callback -->> -Worker: 8. 200 OK 确认收到
```

## 3. 认证

所有API请求必须在HTTP Header中包含有效的API密钥。

-   **Header**: `Authorization`
-   **Value**: `Bearer YOUR_API_KEY`

其中 `YOUR_API_KEY` 由“求真引擎”平台统一分配。

## 4. API端点详解

### 4.1 提交内容生成任务

这是平台的核心入口。用于异步创建一个新的内容生成任务。

-   **Endpoint**: `POST /v1/jobs`
-   **成功响应**: `202 Accepted`
-   **响应体**: `{ "job_id": "uuid-v4-string" }`

#### 请求体 (Request Body)

请求体必须是一个符合以下 **“内容工厂任务 V1 标准报文”** 规范的JSON对象。

| 字段                        | 类型   | 是否必需 | 描述                                                         |
| :-------------------------- | :----- | :------- | :----------------------------------------------------------- |
| `job_id`                    | String | 否       | 调用方可提供一个UUID用于端到端追踪。若不提供，系统将自动生成。 |
| `requester`                 | Object | 否       | 请求来源信息，用于日志和审计。                               |
| `requester.system`          | String | 否       | 例如: `'haolabao'`                                           |
| `requester.user_id`         | String | 否       | 发起请求的销售人员ID，例如: `'bihai'`                        |
| `target_recipe`             | Object | **是**   | **核心参数**，指定使用哪个租户的哪个配方。                   |
| `target_recipe.tenant_id`   | String | **是**   | 目标租户的ID，必须与`LLM_Projects/Tenants/`下的文件夹名完全匹配。例如: `'haola_b2b_poster'` |
| `target_recipe.recipe_name` | String | **是**   | 目标配方的文件名（不含`.md`后缀）。例如: `'b2b_sales_material_generation'` |
| `input_assets`              | Object | **是**   | **核心参数**，一个包含所有动态输入资产的对象。**对象的键名必须与目标租户`context.md`中定义的资产名完全匹配。** |
| `callback_options`          | Object | **是**   | 任务完成后的回调配置。                                       |
| `callback_options.url`      | String | **是**   | 任务完成后，求真引擎将向此URL发送一个`POST`请求，请求体为最终的生成结果。 |
| `callback_options.headers`  | Object | 否       | 发送回调请求时附加的HTTP头，可用于认证。例如: `{"Authorization": "Bearer CALLBACK_SECRET"}` |

#### `input_assets` 对象详解

这是实现动态内容生成的关键。`input_assets`中的每一个键值对都代表一份“运行时”提供的“食材”。

-   **键 (Key)**: 必须是目标租户`context.md`中定义的资产逻辑名称，例如 `customer`, `agent`, `rules`。
-   **值 (Value)**: 一个描述该资产的`Input Asset`对象。

##### `Input Asset` 对象结构

| 字段      | 类型          | 是否必需 | 描述                                                         |
| :-------- | :------------ | :------- | :----------------------------------------------------------- |
| `type`    | String        | **是**   | 目前固定为 `'inline'`，表示内容直接在请求体中提供。          |
| `format`  | String        | **是**   | 内容的格式，支持 `'json'` 或 `'text'`。                      |
| `content` | Object/String | **是**   | 资产的实际内容。如果`format`是`'json'`，则`content`应为一个JSON对象；如果`format`是`'text'`，则`content`应为一个字符串。 |

---

### **示例1：为一个B2B客户创建营销海报**

假设`Haolabao`需要为销售`huangmingming`的客户`马金霞`（`A040_马金霞`）生成一套B2B营销物料。

**`Haolabao`系统需要发送的`POST /v1/jobs`请求体：**

```json
{
  "job_id": "haolabao-job-9527-a040",
  "requester": {
    "system": "haolabao",
    "user_id": "huangmingming"
  },
  "target_recipe": {
    "tenant_id": "haola_b2b_poster",
    "recipe_name": "b2b_sales_material_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "A040",
        "name": "马金霞",
        "company": "中信保城",
        "title": "个险渠道专家",
        "summary": {
          "business_goals": ["赋能个险渠道"],
          "services_of_interest": ["代理人赋能工具", "代理培训", "2026年开门红营销方案"]
        }
      }
    },
    "agent": {
      "type": "inline",
      "format": "text",
      "content": "# 姓名：好啦科技\n# 专业领域：AI赋能销售, 客户经营数字化, 提升转化率, 合规科技"
    },
    "rules": {
        "type": "inline",
        "format": "text",
        "content": "# [核心指令] 启用内容生成的模块组合。\n启用模块：M01, M05, M06, M07, M11\n\n# 海报故事风格：必须虚构一个该保险公司内部的、与目标客户角色相似的“理想工作场景”。\n# SPIN提问逻辑：背景问题(S)应围绕客户的业务指标..."
    }
  },
  "callback_options": {
    "url": "http://haolabao.internal/api/reports/callback",
    "headers": {
      "X-Callback-Token": "a-secure-token-for-haolabao"
    }
  }
}
```

### 4.2 任务结果回调

当任务成功完成后，“求真引擎”会向`callback_options.url`指定的地址发送一个`POST`请求。

#### 回调请求体 (Callback Body)

| 字段           | 类型   | 描述                                                         |
| :------------- | :----- | :----------------------------------------------------------- |
| `job_id`       | String | 与初始请求匹配的Job ID。                                     |
| `status`       | String | 固定为`'completed'`。                                        |
| `completed_at` | String | ISO 8601格式的时间戳。                                       |
| `result`       | Object | **核心结果**，这部分的内容结构与`LLM_Projects`项目`outputs`目录中生成的`report_....json`文件的**根内容**完全一致。 |

---

### **示例2：`Haolabao`收到的回调请求体**

对应示例1的任务完成后，`Haolabao`的`/api/reports/callback`端点会收到以下POST请求体：

```json
{
  "job_id": "haolabao-job-9527-a040",
  "status": "completed",
  "completed_at": "2025-11-02T12:00:00.000Z",
  "result": {
    "customer_id": "A040_马金霞",
    "customer_name": "马金霞",
    "strategy_output": {
      "phase_1_strategy_output": {
        "marketing_strategy": {
          "overall_suggestion": "【洞察】马金霞作为个险渠道专家，对代理人专业能力和营销效率提升有迫切需求。\n【价值】推荐代理人赋能和培训相关服务，能直接解决其核心业务痛点...\n【机会】这是建立长期合作关系...的绝佳时机。"
        },
        "solution_mapping": [
          {
            "customer_need": "提升代理人专业能力和客户经营效率",
            "proposed_solution": "小保",
            "value_proposition": "通过AI生成个性化客户经营海报，帮助代理人<strong>高效触达</strong>客户..."
          }
          // ... 其他 solution_mapping
        ]
      }
    },
    "assets_output": {
      "phase_2_assets_output": {
        "wechat_poster_and_script": [
          {
            "related_service_name": "小保",
            "poster_title": "AI赋能，营销升级",
            "poster_story": "作为个险渠道的资深代理人，小王曾经每天花费大量时间手动制作客户经营素材...\n自从使用了<strong>小保</strong>...",
            "poster_quote": "智能工具让营销更精准，让效率更卓越",
            "poster_call_to_action": "想让每一次客户触达都精准有效？",
            "poster_signature": "您的保险AI助手：好啦客",
            "forwarding_script": "关注<strong>代理人赋能工具</strong>的伙伴们，这款AI海报生成工具真的能帮我们<strong>高效触达</strong>客户..."
          }
          // ... 其他海报和话术
        ]
      }
    },
    "tools_output": {
        // ... 辅助销售工具内容
    }
  }
}
```

## 5. 错误处理

| 状态码                      | 含义           | 描述                                                         |
| :-------------------------- | :------------- | :----------------------------------------------------------- |
| `400 Bad Request`           | 请求无效       | 请求体JSON格式错误，或缺少必需字段。响应体中会包含详细错误。 |
| `401 Unauthorized`          | 未授权         | `Authorization`头缺失或API Key无效。                         |
| `404 Not Found`             | 资源未找到     | 请求中指定的`tenant_id`或`recipe_name`在“求真引擎”中不存在。 |
| `500 Internal Server Error` | 服务器内部错误 | “求真引擎”在接受任务时发生内部错误。                         |

---

这份文档是我们两个团队后续改造工作的“唯一真相来源”。请`Haolabao`团队以此为依据改造`llm-refiner.js`，`LLM_Projects`团队以此为依据改造`orchestration_engine.js`。让我们开始行动！