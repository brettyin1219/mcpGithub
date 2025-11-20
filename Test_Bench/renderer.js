// 相对路径: Test_Bench/renderer.js
// 版本号: 5.0.0
// 时间戳（北京时间）: 2025-11-08 10:44:00
// 代码功能简要描述: V5.0.0 语义化渲染修复版。通过为<p>标签添加CSS margin来控制段落间距，并移除了导致渲染不一致的white-space: pre-line属性，确保了网页预览与最终截图的视觉效果完全一致。

const fs = require('fs').promises;
const path = require('path');
const puppeteer = require('puppeteer');
const express = require('express');
const serveStatic = require('serve-static');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const {
    renderTextWithFormatting,
    parseKnowledgeBase,
    copyAssets
} = require(path.join(PROJECT_ROOT, 'Project_Worker/src/utils/rendering.helpers.js'));

const args = process.argv.slice(2).reduce((acc, arg) => {
    const [key, value] = arg.split('=');
    if (key && value) acc[key.replace('--', '')] = value;
    return acc;
}, {});

const { tenantId, customerFile } = args;

if (!tenantId || !customerFile) {
    console.error('❌ 错误: --tenantId=<tenant_id> 和 --customerFile=<customer_file_name> 参数是必需的。');
    process.exit(1);
}

const SERVER_PORT = 8888;

// [核心修正] 更新硬编码的CSS，移除 white-space: pre-line; 并添加 p 标签的样式
const POSTER_STYLES = `
    * { box-sizing: border-box; } body { margin: 0; font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; }
    .poster-visual-card { border-radius: 8px; overflow: hidden; box-shadow: 0 5px 20px rgba(0,0,0,0.1); display: flex; flex-direction: column; width: 100%; } .poster-image-area { width: 100%; padding-top: 56.25%; position: relative; background-size: cover; background-position: center; background-repeat: no-repeat; /* background-image is set inline */ } .poster-service-on-image { position: absolute; top: 0; left: 0; padding: 12px 15px; background: linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 70%); border-bottom-right-radius: 10px; } .poster-service-on-image span { font-size: 13px; font-weight: 500; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.5); } .poster-title-on-image { position: absolute; bottom: 0; left: 0; right: 0; padding: 15px; color: #fff; font-size: 20px; font-weight: 600; margin: 0; line-height: 1.3; text-shadow: 0 1px 3px rgba(0,0,0,0.5); } .poster-content-area { flex-grow: 1; padding: 20px; color: #fff; position: relative; display: flex; flex-direction: column; } .poster-content-area strong, .highlight { font-weight: 600; } .poster-text-body { margin-bottom: 15px; flex-grow: 1; } .poster-story, .poster-quote { text-shadow: 0 1px 2px rgba(0,0,0,0.2); } .poster-story { font-size: 14px; line-height: 1.7; }
    .poster-story p { margin: 0 0 0.8em 0; } .poster-story p:last-child { margin-bottom: 0; }
    .poster-quote { font-size: 16px; font-weight: 600; border-left: 3px solid rgba(255,255,255,0.7); padding-left: 10px; font-style: italic; margin-top: 15px; } .poster-footer-new { margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2); } .footer-cta { font-size: 15px; font-weight: 600; margin-bottom: 8px; } .footer-signature-group { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } .footer-signature { font-size: 13px; opacity: 0.8; } .ai-artist-credit { font-size: 10px; opacity: 0.6; }
    .theme-premium { background: linear-gradient(45deg, #2c3e50, #34495e); } .theme-warm { background: linear-gradient(45deg, #e67e22, #d35400); } .theme-vibrant { background: linear-gradient(45deg, #16a085, #1abc9c); } .theme-tech { background: linear-gradient(45deg, #2980b9, #3498db); } .theme-fresh { background: linear-gradient(45deg, #27ae60, #2ecc71); }
`;


async function renderPosterImage(posterHtml, outputPath) {
    let browser = null;
    try {
        browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        const page = await browser.newPage();
        
        await page.setViewport({ width: 320, height: 800, deviceScaleFactor: 2 }); 
        
        await page.setContent(posterHtml, { waitUntil: 'networkidle0' });

        const element = await page.$('.poster-visual-card');
        if (element) {
            await new Promise(resolve => setTimeout(resolve, 300));
            await element.screenshot({ path: outputPath, omitBackground: true });
            console.log(`  🖼️  [图片] 已成功生成海报: ${path.basename(outputPath)}`);
        }
    } catch (error) {
        console.error(`❌ 生成海报图片失败: ${outputPath}`, error);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

function renderStrategySection(data) {
    if (!data) return '';
    const d = data.phase_1_strategy_output || data;
    if (!d || !d.solution_mapping) return '';
    const solutionsHtml = (d.solution_mapping || []).map(item => `<div class="insight-item"><h4>${renderTextWithFormatting(item.customer_need)}</h4><p><strong>解决方案:</strong> ${renderTextWithFormatting(item.proposed_solution)}</p><div class="preserve-lines">${renderTextWithFormatting(item.value_proposition)}</div></div>`).join('');
    return `<div class="module-section"><h2><i class="fas fa-lightbulb"></i> 整体营销策略</h2><div class="insight-item" style="background: var(--primary-color); color: white;"><div class="preserve-lines" style="font-size: 16px;">${renderTextWithFormatting(d.marketing_strategy?.overall_suggestion)}</div></div></div><div class="module-section"><h2><i class="fas fa-puzzle-piece"></i> 解决方案匹配</h2><div class="insight-grid">${solutionsHtml}</div></div><div class="module-section"><h2><i class="fas fa-user-magnifying-glass"></i> 客户洞察分析</h2><div class="insight-grid"><div class="insight-item"><h4>生活方式洞察</h4><div class="preserve-lines">${renderTextWithFormatting(d.lifestyle_insight?.lifestyle_summary)}</div><div class="preserve-lines">${renderTextWithFormatting(d.lifestyle_insight?.lifestyle_evidence)}</div></div><div class="insight-item"><h4>核心痛点/焦虑分析</h4><div class="preserve-lines">${renderTextWithFormatting(d.pain_point_analysis?.core_anxiety_summary)}</div><div class="preserve-lines">${renderTextWithFormatting(d.pain_point_analysis?.core_anxiety_evidence)}</div></div></div></div>`;
}

function createPosterContentHtml(material) {
    return `
        <div class="poster-text-body">
            <div class="poster-story">${renderTextWithFormatting(material.poster_story)}</div>
            <div class="poster-quote">“${renderTextWithFormatting(material.poster_quote)}”</div>
        </div>
        <div class="poster-footer-new">
            <div class="footer-cta">${renderTextWithFormatting(material.poster_call_to_action)}</div>
            <div class="footer-signature-group">
                <div class="footer-signature">— ${material.poster_signature}</div>
                <div class="ai-artist-credit">由 好啦AI助手生成</div>
            </div>
        </div>`;
}

function renderToolsSection(data) {
    if (!data) return '';
    const d = data.phase_3_tools_output || data;
    if (!d || typeof d !== 'object' || Object.keys(d).length === 0) return '';

    const agenda = d.meeting_agenda ? `
        <div class="tool-card">
            <h4><i class="fas fa-calendar-check"></i> 建议会议议程</h4>
            <p><strong>目标:</strong> ${renderTextWithFormatting(d.meeting_agenda.objective)}</p>
            <ul>${(d.meeting_agenda.agenda_points || []).map(p => `<li>${renderTextWithFormatting(p)}</li>`).join('')}</ul>
        </div>` : '';

    const talkingPoints = d.key_talking_points && d.key_talking_points.length > 0 ? `
        <div class="tool-card">
            <h4><i class="fas fa-bullhorn"></i> 关键沟通要点</h4>
            <ul>${d.key_talking_points.map(p => `<li>${renderTextWithFormatting(p)}</li>`).join('')}</ul>
        </div>` : '';

    const email = d.follow_up_email_draft ? `
        <div class="tool-card email-draft">
            <h4><i class="fas fa-envelope"></i> 跟进邮件草稿</h4>
            <div class="email-body">
                <p><strong>主题:</strong> ${renderTextWithFormatting(d.follow_up_email_draft.subject)}</p>
                <hr>
                <div class="preserve-lines">${renderTextWithFormatting(d.follow_up_email_draft.body)}</div>
            </div>
        </div>` : '';

    const spin = d.spin_selling_questions ? `
        <div class="tool-card">
            <h4><i class="fas fa-question-circle"></i> SPIN 引导式提问</h4>
            <div class="spin-grid">
                <div class="spin-card"><h5>背景问题 (Situation)</h5><ul>${(d.spin_selling_questions.situation_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>难题问题 (Problem)</h5><ul>${(d.spin_selling_questions.problem_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>暗示问题 (Implication)</h5><ul>${(d.spin_selling_questions.implication_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>需求效益问题 (Need-Payoff)</h5><ul>${(d.spin_selling_questions.need_payoff_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
            </div>
        </div>` : '';

    return `<div class="module-section">
                <h2><i class="fas fa-tools"></i> 辅助销售工具</h2>
                <div class="tools-layout">
                    ${agenda}
                    ${talkingPoints}
                    ${email}
                    ${spin}
                </div>
            </div>`;
}


async function main() {
    console.log(`[中央渲染服务 V5.0.0] 启动...`);
    console.log(`  - 租户: ${tenantId}`);
    console.log(`  - 客户: ${customerFile}`);
    
    let server = null;
    
    try {
        const tenantDir = path.join(PROJECT_ROOT, 'Tenants', tenantId);
        const outputDir = path.join(tenantDir, 'outputs');
        
        const app = express();
        app.use(serveStatic(outputDir));
        
        const reportJsonPath = path.join(outputDir, `report_${customerFile}`);
        const outputPath = reportJsonPath.replace('.json', '.html');
        
        const [jsonData, template] = await Promise.all([
            fs.readFile(reportJsonPath, 'utf8'),
            fs.readFile(path.join(__dirname, 'templates', 'report.html'), 'utf8')
        ]);
        const reportData = JSON.parse(jsonData);
        const resultData = reportData.result || reportData;

        let customerName = resultData.customer_name || resultData.customer_id || customerFile.replace(/\.(json|txt)$/, '');
        
        const knowledgeBasePath = path.join(tenantDir, 'inputs', 'project_inputs', 'knowledge_base.txt');
        const serviceVisualsMap = parseKnowledgeBase(await fs.readFile(knowledgeBasePath, 'utf8').catch(() => ''));

        const assetsData = resultData['营销物料产出'] || resultData.assets_output;
        const strategyData = resultData['策略分析结果'] || resultData.strategy_output;
        const toolsData = resultData['辅助销售工具产出'] || resultData.tools_output;

        const materials = (assetsData?.phase_2_assets_output || assetsData)?.wechat_poster_and_script || [];
        
        await copyAssets(materials, serviceVisualsMap, path.join(tenantDir, 'inputs'), outputDir);
        
        await new Promise(resolve => {
            server = app.listen(SERVER_PORT, () => {
                console.log(`  [诊断] 本地图片服务器已在 http://localhost:${SERVER_PORT} 启动 (根目录: ${path.relative(PROJECT_ROOT, outputDir)})`);
                resolve();
            });
        });
        
        let assetsHtml = '';
        const imageGenerationTasks = [];

        for (const [index, material] of materials.entries()) {
            const visualInfo = serviceVisualsMap.get(material.related_service_name) || { theme: 'theme-premium', image: null };
            
            const reportImageUrl = visualInfo.image ? `./assets/${visualInfo.image}` : '';
            const posterCardHtmlForReport = `
                <div class="poster-visual-card">
                    <div class="poster-image-area" style="--poster-bg-image: url('${reportImageUrl}');">
                        <div class="poster-service-on-image"><span>${material.related_service_name}</span></div>
                        <h3 class="poster-title-on-image">${material.poster_title}</h3>
                    </div>
                    <div class="poster-content-area ${visualInfo.theme}">${createPosterContentHtml(material)}</div>
                </div>`;
            
            const puppeteerImageUrl = visualInfo.image ? `http://localhost:${SERVER_PORT}/assets/${visualInfo.image}` : '';
            const directImageStyle = `background-image: linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.1) 30%, transparent 50%), url('${puppeteerImageUrl}');`;
            
            const posterCardHtmlForPuppeteer = `
                <div class="poster-visual-card">
                    <div class="poster-image-area" style="${directImageStyle}">
                        <div class="poster-service-on-image"><span>${material.related_service_name}</span></div>
                        <h3 class="poster-title-on-image">${material.poster_title}</h3>
                    </div>
                    <div class="poster-content-area ${visualInfo.theme}">${createPosterContentHtml(material)}</div>
                </div>`;

            const fullHtmlForPuppeteer = `<!DOCTYPE html><html><head><style>${POSTER_STYLES}</style></head><body>${posterCardHtmlForPuppeteer}</body></html>`;

            const imageFilename = `poster_${customerName.replace(/[\\/:*?"<>|]/g, '_')}_${index + 1}_${material.related_service_name.replace(/[\\/:*?"<>|]/g, '_')}.png`;
            const imageOutputPath = path.join(outputDir, imageFilename);
            
            imageGenerationTasks.push(renderPosterImage(fullHtmlForPuppeteer, imageOutputPath));
            
            const downloadButtonHtml = `<a href="./${imageFilename}" download="${imageFilename}" class="btn"><i class="fas fa-camera-retro"></i> 下载海报图片</a>`;

            assetsHtml += `
                <div class="material-group">
                    <div class="poster-package">${posterCardHtmlForReport}<div class="actions">${downloadButtonHtml}</div></div>
                    <div class="script-card"><h4><i class="fas fa-feather-alt"></i> 配套转发话术</h4><div class="script-content preserve-lines">${renderTextWithFormatting(material.forwarding_script)}</div><div class="actions"><button class="btn" onclick="copyScript(this)"><i class="fas fa-copy"></i> 复制转发话术</button></div></div>
                </div>`;
        }
        
        const finalAssetsHtml = materials.length > 0
            ? `<div class="module-section"><h2><i class="fab fa-weixin"></i> 微信海报与话术</h2><div class="materials-container">${assetsHtml}</div></div>`
            : '';

        let finalHtml = template.replace(/{{customer_name}}/g, customerName)
                                .replace('{{STRATEGY_OUTPUT_SECTION}}', renderStrategySection(strategyData) || '')
                                .replace('{{ASSETS_OUTPUT_SECTION}}', finalAssetsHtml)
                                .replace('{{TOOLS_OUTPUT_SECTION}}', renderToolsSection(toolsData) || '');
        
        await fs.writeFile(outputPath, finalHtml, 'utf8');
        console.log(`✅ [报告] 已成功渲染至: ${path.relative(PROJECT_ROOT, outputPath)}`);
        
        if (imageGenerationTasks.length > 0) {
            console.log(`--- 开始自动化生成海报图片 ---`);
            await Promise.all(imageGenerationTasks);
            console.log(`--- 海报图片生成完毕 ---`);
        }

    } catch (error) {
        console.error('❌ 渲染失败:', error);
        process.exit(1);
    } finally {
        if (server) {
            await new Promise(resolve => server.close(resolve));
            console.log('  [诊断] 本地图片服务器已关闭');
        }
    }
}

main();