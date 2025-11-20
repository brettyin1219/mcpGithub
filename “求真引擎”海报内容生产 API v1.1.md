# “求真引擎”海报内容生产 API v1.1

**版本:** 1.1 (海报生产专用版)
**状态:** **定稿**
**面向用户:** 内部开发及业务团队

## 1. 写在前面：专为海报而生

本文档是`“求真引擎”内容工厂 API v1.0`的专用子集，旨在帮助我们的同事快速、高效地调用平台能力，**专注于生成各类业务场景下的个性化营销海报**。

**核心目标**：通过一个标准的API调用，为指定客户（无论是终端客户C、代理人A还是业务伙伴B）生成一套包含**策略洞察、海报文案及配套话术**的完整营销材料。

**局域网调用须知**：
由于我们将在内部网络（同一个Wi-Fi）进行测试，回调地址（`callback_options.url`）**必须使用您本机的局域网IP地址**，而不是`localhost`或`127.0.0.1`，否则API工作者将无法将结果发送回您的电脑。

> **如何找到您的局域网IP？**
> *   **Mac**: `系统偏好设置` > `网络` > `Wi-Fi` > `详细信息...`，查找您的`IP地址`（通常以`192.168.x.x`开头）。
> *   **Windows**: 在命令提示符中输入 `ipconfig`，查找“无线局域网适配器 WLAN”下的`IPv4 地址`。

## 2. 核心工作流

工作流程与平台标准流程完全一致。您提交一个“海报制作任务”，平台异步处理后，会将包含海报文案、话术等内容的完整JSON包，通过HTTP POST请求发送回您指定的`callback_options.url`。

```mermaid
sequenceDiagram
    participant Your_App as 你的测试应用
    participant API as 海报工厂API网关
    participant Queue as 消息队列
    participant Worker as 求真引擎Worker
    participant Your_Callback as 你的回调接收服务

    Your_App->>+API: 1. POST /v1/jobs 提交海报生成任务
    API-->>-Your_App: 2. 202 Accepted 返回 job_id
    API->>+Queue: 3. 任务入队

    Worker->>+Queue: 4. 获取任务
    Worker->>Worker: 5. 执行“策略分析”、“文案生成”等步骤
    Worker-->>-Queue: 6. 任务完成

    Worker->>+Your_Callback: 7. POST /your-callback-url 发送最终结果
    Your_Callback-->>-Worker: 8. 200 OK 确认收到
```

## 3. 认证

所有API请求必须在HTTP Header中包含有效的API密钥。

-   **Header**: `Authorization`
-   **Value**: `Bearer YOUR_API_KEY` (请向CTO获取)

## 4. API端点详解： `POST /v1/jobs`

这是**唯一**需要您调用的端点。

### 请求体 (Request Body) 关键字段说明

| 字段                        | 类型   | 必需   | 描述 (海报生产场景)                                          |
| :-------------------------- | :----- | :----- | :----------------------------------------------------------- |
| `target_recipe`             | Object | **是** | **核心参数**，指定本次海报生产的“业务模板”。                 |
| `target_recipe.tenant_id`   | String | **是** | **海报主题/品牌**。决定了AI使用的知识库、品牌信息和业务规则。可选值包括：<br>- `citicpru_a2c_poster` (中信保诚-养老海报)<br>- `dehua_a2c_podcast_promo` (德华安顾-播客推广海报)<br>- `taikang_a2c_senior_community_poster` (泰康-养老社区海报)<br>- `haola_b2a_poster` (好啦-赋能代理人海报)<br>- `haola_b2b_poster` (好啦-面向B端伙伴海报) |
| `target_recipe.recipe_name` | String | **是** | **生产流程**。决定了AI执行的步骤。可选值：<br>- `b2c_poster_generation` (适用于A2C/B2A场景)<br>- `b2b_sales_material_generation` (适用于B2B场景，包含SPIN话术等) |
| `input_assets`              | Object | **是** | **核心参数**，本次海报生产的“动态原料”。                     |
| `input_assets.customer`     | Object | **是** | **目标客户的画像**。这是实现“个性化”的核心，必须提供。其`content`为一个JSON对象。 |
| `input_assets.agent`        | Object | 否     | **AI扮演的销售角色**。用于海报署名和话术口吻。若不提供，则使用租户内置的默认`agent_profile.txt`。 |
| `callback_options`          | Object | **是** | 任务完成后的回调配置。                                       |
| `callback_options.url`      | String | **是** | **极其重要**，必须是您本机在局域网中可被访问到的地址。例如: `http://192.168.1.101:8080/my-callback`。 |

---
## 5. 实战请求示例

### 示例1：【A2C场景】为一位终端客户生成养老规划海报

**目标**：为中信保诚的客户“陈女士”生成一套个性化的养老主题海报。

```json
{
  "job_id": "a2c-poster-job-001",
  "target_recipe": {
    "tenant_id": "citicpru_a2c_poster",
    "recipe_name": "b2c_poster_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "CUST_CHEN_005",
        "name": "陈女士",
        "profile": {
          "gender": "女",
          "birth_year": 1968,
          "long_term_care_attitude": "请护工上门护理，在熟悉的环境中更自在、更有安全感",
          "services_of_interest": [
            "居家安全类适老化改造评估、智能设备安装"
          ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

### 示例2：【B2A场景】为一位新人代理人生成工具推广海报

**目标**：向保险行业新人“李明”推广我们的“好啦AI邀约助手”，解决他“不敢开口”的痛点。

```json
{
  "job_id": "b2a-promo-job-002",
  "target_recipe": {
    "tenant_id": "haola_b2a_poster",
    "recipe_name": "b2c_poster_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "AGENT_NEWBIE_001",
        "name": "李明 (入职3个月)",
        "profile": {
          "title": "新人代理人",
          "pain_points": [
            "公司给了一批养老测评的客户名单，但完全不敢打电话，怕被当成骚扰电话直接挂掉。",
            "培训时学的话术不会灵活使用，感觉自己像个机器人。"
          ],
          "goals": [
            "希望能有‘破冰’的方法，让第一次跟客户接触不那么尴尬。"
          ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

### 示例3：【B2B场景】为B端合作伙伴生成解决方案营销材料

**目标**：为华泰人寿的“李明明”副总经理，生成一套关于“好啦客”如何帮助他们提升养老测评转化率的营销材料。

```json
{
  "job_id": "b2b-solution-job-003",
  "target_recipe": {
    "tenant_id": "haola_b2b_poster",
    "recipe_name": "b2b_sales_material_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "A019",
        "name": "李明明",
        "company": "华泰人寿",
        "title": "副总经理，分管市场推广、健康服务",
        "summary": {
          "business_goals": [ "推动健康险产品创新" ],
          "pain_points": [ "需要为已采购的养老测评工具寻找更高效的转化路径" ],
          "services_of_interest": [ "好啦客（AI内容生成与合规引擎）" ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

## 6. 任务结果回调详解

任务成功后，您的回调端点将收到一个结构如下的 `POST` 请求。

| 字段           | 类型   | 描述                                                     |
| :------------- | :----- | :------------------------------------------------------- |
| `job_id`       | String | 与您请求时一致的Job ID。                                 |
| `status`       | String | 固定为`'completed'`。                                    |
| `completed_at` | String | ISO 8601格式的时间戳。                                   |
| `result`       | Object | **核心产出**，一个包含了策略、海报文案和话术的JSON对象。 |

### `result` 对象核心结构示例

```json
{
  "job_id": "a2c-poster-job-001",
  "status": "completed",
  "completed_at": "2025-11-03T10:30:00.000Z",
  "result": {
    "customer_name": "陈女士",
    // 策略分析产出
    "strategy_output": {
      "phase_1_strategy_output": {
        "marketing_strategy": {
          "overall_suggestion": "【洞察】陈女士对居家养老有强烈偏好，并关注居家安全...\n【价值】推荐‘适老化改造’服务能精准命中其核心关切...\n【机会】这是打开家庭保障和长期护理险话题的绝佳切入点。"
        },
        "solution_mapping": [
          {
            "customer_need": "希望在家中安全、自在地养老",
            "proposed_solution": "中信保诚人寿·适老化改造",
            "value_proposition": "通过专业的居家环境安全评估与改造，为您消除家中潜在的<strong>安全隐患</strong>..."
          }
          // ... 其他2个匹配的服务
        ]
      }
    },
    // 营销物料产出
    "assets_output": {
      "phase_2_assets_output": {
        "wechat_poster_and_script": [
          {
            "related_service_name": "中信保诚人寿·适老化改造",
            "poster_title": "给家一份安心，让爱没有意外",
            "poster_story": "邻居的王阿姨，前阵子起夜时不小心在卫生间滑倒了...\n这件事让我意识到，对于我们这个年纪，家里的<strong>安全细节</strong>太重要了。后来了解了<strong>中信保诚人寿</strong>的适老化改造服务...",
            "poster_quote": "真正的品质养老，是从每一个让家人安心的细节开始的。",
            "poster_call_to_action": "您是否也想为家里的长辈消除安全隐患？",
            "poster_signature": "您的养老规划师 张经理",
            "forwarding_script": "陈女士您好，上次您提到希望居家养老，这让我想到了居家安全的重要性。我们公司正好有专业的适老化改造服务，分享一个案例给您，或许对您有启发..."
          }
          // ... 其他4套海报与话术
        ]
      }
    }
  }
}
```

---

这份文档应该足以让您的同事们快速上手。祝大家使用愉快，让AI为我们的业务增长注入新的动力！