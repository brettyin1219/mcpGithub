# 路径: create_project_archive_v3.py
# 版本: 6.0.0
# 时间: 2024-10-28 11:30:00
# 功能描述: (引入双重截断机制) 一个专业的、可通用的项目档案生成器。
#           1. (核心优化) 新增按字符数截断的功能，解决了单行超大文件（如minified JS）无法被有效截断的问题。
#           2. (配置更新) 新增 TRUNCATE_CHARS 配置项，与 TRUNCATE_LINES 共同作用，以先达到的阈值为准。
#           3. (报告优化) 截断报告更精确，会显示实际截断的行数和字符数，并说明截断原因。
#           4. (功能扩展) LANGUAGE_MAP 扩展，能识别一些常见的无后缀配置文件（如 LICENSE, README）。
#           5. (性能提升) 文件内容读取方式优化，避免一次性将超大文件读入内存。
#           6. (透明性) 在档案和命令行中提供详细的执行摘要。

import os
import datetime

# -----------------------------------------------------------------------------
# --- 配置区 ---
# 您可以根据任何项目的需求，自由修改这些配置，以控制归档的内容。
# -----------------------------------------------------------------------------

# 1. 核心配置：定义哪些文件类型将被视为“代码文件”。
LANGUAGE_MAP = {
    '.py': 'python', '.html': 'html', '.css': 'css', '.js': 'javascript',
    '.ts': 'typescript', '.jsx': 'jsx', '.tsx': 'tsx', '.vue': 'vue',
    '.json': 'json', '.yml': 'yaml', '.yaml': 'yaml', '.xml': 'xml',
    '.toml': 'toml', '.ini': 'ini', '.cfg': 'ini', '.sql': 'sql',
    '.txt': 'text', '.rst': 'rst', '.md': 'markdown', '.sh': 'shell', '.bat': 'batch',
    'Dockerfile': 'dockerfile',
    'LICENSE': 'text',           # <--- 优化点: 扩展识别无后缀文件
    'README': 'markdown',
    'requirements.txt': 'text',
}

# 2. 需要【完全排除】的目录名称。
EXCLUDE_DIRS = {
    '.git', '__pycache__', '.venv', 'venv', 'env', 'node_modules', '.vscode', '.idea',
    'dist', 'build', 'target', 'eggs', '.eggs', '.history', 'bak', 'backup',
    'uploads', 'downloads', 'cache', 'instance', 'quality_reports', 'log', 'logs', 
    'output', 'outputs'
}

# 3. 需要【完全排除】的特定文件名。
EXCLUDE_FILES = {
    'create_project_archive.py', 'create_project_archive_v2.py', # 排除脚本自身
    'create_project_archive_v3.py',
    '.DS_Store', 'Thumbs.db', 'Package-lock.json'
}

# 4. 需要【完全排除】的文件扩展名。
EXCLUDE_EXTENSIONS = {
    '.pyc', '.pyd', '.so', '.o', '.a', '.dll', '.exe',
    '.log', '.tmp', '.swp', '.swo',
    '.db', '.sqlite', '.sqlite3', '.db-journal',
    '.zip', '.rar', '.7z', '.tar', '.gz',
}

# 5. 文件大小限制 (单位: KB)
#    - 作用: 任何被识别为“代码文件”的文件，如果其体积超过此设定值，将被【部分截断】处理。
MAX_FILE_SIZE_KB = 30

# 6. 大文件截断行数
#    - 作用: 当文件大小超限时，脚本最多只读取并嵌入文件的前 N 行。
TRUNCATE_LINES = 100

# 7. [新增] 大文件截断字符数 # <--- 优化点: 新增核心配置
#    - 作用: 当文件大小超限时，脚本最多只读取并嵌入文件的前 N 个字符。
#    - 机制: 与 TRUNCATE_LINES 同时生效，以【先达到】的限制为准，完美解决单行超大文件问题。
TRUNCATE_CHARS = 8192 # (例如 8KB)


# -----------------------------------------------------------------------------
# --- 脚本主逻辑 (通常无需修改) ---
# -----------------------------------------------------------------------------

def get_initial_structure_and_files(root_dir):
    """
    遍历项目，生成结构树，并根据文件类型【初步】分类文件。
    返回: (结构树字符串, 初始文件分类字典)
    """
    stats = {
        'potential_embedded': [],
        'referenced_by_type': [],
        'excluded_items': []
    }
    structure_lines = [f"{os.path.basename(root_dir)}/\n"]
    
    # 使用os.walk进行一次性遍历以收集文件和排除项
    for root, dirs, files in os.walk(root_dir, topdown=True):
        # 排除目录
        excluded_in_this_level = {d for d in dirs if d in EXCLUDE_DIRS}
        dirs[:] = sorted([d for d in dirs if d not in EXCLUDE_DIRS], key=lambda d: d.lower())
        
        for d in excluded_in_this_level:
            rel_path = os.path.relpath(os.path.join(root, d), root_dir).replace('\\', '/')
            stats['excluded_items'].append(f"{rel_path}/")

        # 初步分类文件
        valid_files = sorted([f for f in files if f not in EXCLUDE_FILES and os.path.splitext(f)[1] not in EXCLUDE_EXTENSIONS], key=lambda f: f.lower())
        for f in valid_files:
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, root_dir).replace('\\', '/')
            ext = os.path.splitext(f)[1]
            lang_key = f if f in LANGUAGE_MAP else ext
            
            if lang_key in LANGUAGE_MAP:
                stats['potential_embedded'].append(rel_path)
            else:
                stats['referenced_by_type'].append(rel_path)

    # 单独生成结构树，确保美观和准确
    def build_tree(path, prefix=""):
        try:
            items = sorted([item for item in os.listdir(path)], key=lambda x: (os.path.isdir(os.path.join(path, x)), x.lower()))
        except PermissionError:
            return

        filtered_items = [
            item for item in items if not (
                (os.path.isdir(os.path.join(path, item)) and item in EXCLUDE_DIRS) or
                (item in EXCLUDE_FILES) or
                (os.path.splitext(item)[1] in EXCLUDE_EXTENSIONS)
            )
        ]

        for i, item in enumerate(filtered_items):
            full_path = os.path.join(path, item)
            is_last = (i == len(filtered_items) - 1)
            connector = "└── " if is_last else "├── "
            
            structure_lines.append(f"{prefix}{connector}{item}{'/' if os.path.isdir(full_path) else ''}\n")
            
            if os.path.isdir(full_path):
                new_prefix = prefix + ("    " if is_last else "│   ")
                build_tree(full_path, new_prefix)
    
    build_tree(root_dir)
    return "".join(structure_lines), stats


def create_project_markdown():
    project_root = os.path.dirname(os.path.abspath(__file__))
    project_name = os.path.basename(project_root)
    output_filename = f"{project_name}_archive.md"
    output_filepath = os.path.join(project_root, output_filename)
    
    EXCLUDE_FILES.add(output_filename)

    structure_tree, initial_files = get_initial_structure_and_files(project_root)

    # --- 文件最终分类 ---
    final_embedded_files = []
    final_partial_files = [] 
    final_referenced_files = list(initial_files['referenced_by_type'])
    oversized_files_report = []

    for rel_path in initial_files['potential_embedded']:
        file_path = os.path.join(project_root, rel_path)
        try:
            file_size_kb = os.path.getsize(file_path) / 1024
            if file_size_kb > MAX_FILE_SIZE_KB:
                final_partial_files.append(rel_path) 
                oversized_files_report.append(f"{rel_path} ({file_size_kb:.2f} KB)")
            else:
                final_embedded_files.append(rel_path)
        except FileNotFoundError:
            print(f"[警告] 文件大小检查失败，未找到: {rel_path}")
            continue
    
    final_embedded_files.sort()
    final_partial_files.sort()
    final_referenced_files.sort()
    
    all_processed_files = sorted(final_embedded_files + final_partial_files + final_referenced_files)
    total_processed_count = len(all_processed_files)

    with open(output_filepath, 'w', encoding='utf-8') as md_file:
        now = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        # --- 档案清单头部 ---
        md_file.write(f"# 【项目代码与结构终极档案】\n\n")
        md_file.write(f"**项目名称**: {project_name}\n\n")
        md_file.write("## 档案清单 (Archive Manifest)\n\n")
        md_file.write(f"- **生成时间**: {now}\n")
        md_file.write(f"- **档案内容统计**:\n")
        md_file.write(f"  - ` {len(final_embedded_files)} ` 个代码文件 (完整嵌入)\n")
        md_file.write(f"  - ` {len(final_partial_files)} ` 个代码文件 (部分截断, 因 > {MAX_FILE_SIZE_KB} KB)\n")
        md_file.write(f"  - ` {len(final_referenced_files)} ` 个引用文件 (仅记录路径)\n")
        md_file.write(f"  - **` {total_processed_count} ` 个文件共计被处理**\n\n")
        
        # --- 折叠列表 (引用与排除) ---
        md_file.write("<details>\n")
        md_file.write(f"<summary><strong>被引用的 {len(final_referenced_files)} 个文件列表 (点击展开)</strong></summary>\n\n")
        if final_referenced_files:
            md_file.write("```text\n" + "\n".join(f"- {item}" for item in final_referenced_files) + "\n```\n")
        else:
            md_file.write("\n_没有文件被配置为仅引用。_\n")
        md_file.write("</details>\n\n")

        md_file.write("<details>\n")
        md_file.write(f"<summary><strong>被排除的 {len(set(initial_files['excluded_items']))} 个文件/目录 (点击展开)</strong></summary>\n\n")
        if initial_files['excluded_items']:
            md_file.write("```text\n" + "\n".join(f"- {item}" for item in sorted(list(set(initial_files['excluded_items'])))) + "\n```\n")
        else:
             md_file.write("\n_没有文件或目录被排除。_\n")
        md_file.write("</details>\n\n")
        md_file.write("---\n\n")

        # --- 结构图与文件内容 ---
        md_file.write("## 项目结构图\n\n")
        md_file.write("```text\n" + structure_tree + "```\n\n")
        md_file.write("---\n\n")
        md_file.write("## 文件详细内容\n\n")

        for relative_path in all_processed_files:
            file_path = os.path.join(project_root, relative_path)
            filename = os.path.basename(file_path)
            ext = os.path.splitext(filename)[1]
            lang_key = filename if filename in LANGUAGE_MAP else ext
            language = LANGUAGE_MAP.get(lang_key, '')

            try:
                # 完整嵌入文件
                if relative_path in final_embedded_files:
                    with open(file_path, 'r', encoding='utf-8', errors='ignore') as code_file:
                        content = code_file.read()
                    md_file.write(f"### **[代码文件 - 完整] 路径**: `{relative_path}`\n\n")
                    md_file.write(f"```{language}\n{content.strip()}\n```\n\n---\n\n")
                    print(f"[已嵌入 - 完整] {relative_path}")

                # 部分截断文件 (核心优化逻辑) # <--- 优化点: 整个代码块重构
                elif relative_path in final_partial_files:
                    content_lines = []
                    char_count = 0
                    line_count = 0
                    total_lines = 0

                    with open(file_path, 'r', encoding='utf-8', errors='ignore') as code_file:
                        # 逐行读取，避免内存溢出
                        for i, line in enumerate(code_file):
                            total_lines = i + 1 # 实时更新总行数
                            if line_count >= TRUNCATE_LINES:
                                break
                            if char_count + len(line) > TRUNCATE_CHARS and line_count > 0:
                                # 如果加上这行就超字符数，且我们已经至少读了一行，就停止
                                break
                            
                            content_lines.append(line)
                            char_count += len(line)
                            line_count += 1
                    
                    content = "".join(content_lines)
                    # 如果内容仍然超出字符限制（比如第一行就超长），则硬截断
                    if len(content) > TRUNCATE_CHARS:
                         content = content[:TRUNCATE_CHARS]

                    file_size_kb = os.path.getsize(file_path) / 1024
                    
                    md_file.write(f"### **[代码文件 - 截断] 路径**: `{relative_path}`\n\n")
                    # <--- 优化点: 报告更详细
                    md_file.write(f"> _此文件大小为 {file_size_kb:.2f} KB (共 {total_lines} 行)，超过 {MAX_FILE_SIZE_KB} KB 限制。_\n")
                    md_file.write(f"> _根据 `TRUNCATE_LINES={TRUNCATE_LINES}` 和 `TRUNCATE_CHARS={TRUNCATE_CHARS}` 的双重限制，仅显示 **前 {line_count} 行** (约 **{len(content)/1024:.2f} KB**) 的预览内容。_\n\n")
                    md_file.write(f"```{language}\n{content.strip()}\n```\n\n---\n\n")
                    print(f"[已嵌入 - 截断] {relative_path}")

                # 仅引用文件
                elif relative_path in final_referenced_files:
                    md_file.write(f"### **[引用文件] 路径**: `{relative_path}`\n\n")
                    md_file.write(f"> _此文件类型被配置为仅引用，不包含具体内容。_\n\n---\n\n")
                    print(f"[已引用] {relative_path}")
            
            except Exception as e:
                print(f"[错误] 处理文件失败: {relative_path} - {e}")

    # --- 执行摘要 ---
    print("\n" + "="*60)
    print("项目档案生成完毕！")
    print(f"文件已保存至: {output_filepath}")
    print("\n--- 执行摘要 ---")
    print(f"代码文件 (完整嵌入): {len(final_embedded_files)}")
    print(f"代码文件 (部分截断): {len(final_partial_files)}")
    print(f"引用文件 (仅路径):   {len(final_referenced_files)}")
    print(f"总计处理文件:       {total_processed_count}")
    print(f"排除的文件/目录:    {len(set(initial_files['excluded_items']))} (详情请查看档案文件顶部)")

    if oversized_files_report:
        print(f"\n--- {len(oversized_files_report)} 个文件因超出 {MAX_FILE_SIZE_KB} KB 大小限制被部分截断 ---")
        for item in sorted(oversized_files_report):
            print(f"- {item}")

    print("="*60)

if __name__ == "__main__":
    create_project_markdown()