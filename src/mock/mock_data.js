export const mockData = {
  "categories": [
    {
      "id": "ssh-connection",
      "name": "SSH 连接管理",
      "icon": "🔗",
      "order": 0,
      "sites": [
        {
          "id": "ssh-keygen",
          "name": "生成 SSH 密钥",
          "url": "ssh-keygen -t rsa -b 4096 -C \"your_email@example.com\"",
          "description": "生成 RSA 4096 位密钥对"
        },
        {
          "id": "ssh-copy-id",
          "name": "复制公钥到服务器",
          "url": "ssh-copy-id user@hostname",
          "description": "将公钥复制到远程服务器"
        },
        {
          "id": "ssh-login",
          "name": "SSH 登录服务器",
          "url": "ssh -p 22 user@hostname",
          "description": "使用指定端口登录服务器"
        },
        {
          "id": "ssh-with-key",
          "name": "使用指定密钥登录",
          "url": "ssh -i /path/to/key.pem user@hostname",
          "description": "使用指定私钥文件登录"
        },
        {
          "id": "ssh-port-forward",
          "name": "SSH 端口转发",
          "url": "ssh -L 8080:localhost:80 user@hostname",
          "description": "本地端口转发到远程服务器"
        },
        {
          "id": "ssh-tunnel",
          "name": "SSH 反向隧道",
          "url": "ssh -R 8080:localhost:3000 user@gateway.com",
          "description": "将本地服务暴露到公网"
        },
        {
          "id": "scp-copy",
          "name": "SCP 复制文件",
          "url": "scp local/file.txt user@hostname:/remote/path/",
          "description": "安全复制文件到远程服务器"
        },
        {
          "id": "scp-download",
          "name": "SCP 下载文件",
          "url": "scp user@hostname:/remote/file.txt ./local/",
          "description": "从远程服务器下载文件"
        },
        {
          "id": "scp-dir",
          "name": "SCP 复制目录",
          "url": "scp -r local/dir user@hostname:/remote/path/",
          "description": "递归复制整个目录"
        }
      ]
    },
    {
      "id": "docker-basic",
      "name": "Docker 基础操作",
      "icon": "🐳",
      "order": 1,
      "sites": [
        {
          "id": "docker-pull",
          "name": "拉取镜像",
          "url": "docker pull nginx:latest",
          "description": "从仓库拉取最新镜像"
        },
        {
          "id": "docker-run",
          "name": "启动容器",
          "url": "docker run -d -p 80:80 --name webserver nginx",
          "description": "后台运行容器并映射端口"
        },
        {
          "id": "docker-build",
          "name": "构建镜像",
          "url": "docker build -t myapp:1.0 .",
          "description": "从 Dockerfile 构建镜像"
        },
        {
          "id": "docker-ps",
          "name": "查看运行容器",
          "url": "docker ps -a",
          "description": "查看所有容器（包括停止的）"
        },
        {
          "id": "docker-stop",
          "name": "停止容器",
          "url": "docker stop container_name",
          "description": "停止正在运行的容器"
        },
        {
          "id": "docker-rm",
          "name": "删除容器",
          "url": "docker rm container_name",
          "description": "删除已停止的容器"
        },
        {
          "id": "docker-images",
          "name": "查看镜像列表",
          "url": "docker images",
          "description": "列出所有本地镜像"
        },
        {
          "id": "docker-rmi",
          "name": "删除镜像",
          "url": "docker rmi image_name:tag",
          "description": "删除指定镜像"
        },
        {
          "id": "docker-logs",
          "name": "查看容器日志",
          "url": "docker logs -f container_name",
          "description": "实时跟踪容器日志输出"
        },
        {
          "id": "docker-exec",
          "name": "进入容器",
          "url": "docker exec -it container_name bash",
          "description": "交互式进入容器终端"
        }
      ]
    },
    {
      "id": "docker-compose",
      "name": "Docker Compose",
      "icon": "🐙",
      "order": 2,
      "sites": [
        {
          "id": "compose-up",
          "name": "启动服务",
          "url": "docker-compose up -d",
          "description": "后台启动所有服务"
        },
        {
          "id": "compose-down",
          "name": "停止并删除",
          "url": "docker-compose down",
          "description": "停止并删除容器和网络"
        },
        {
          "id": "compose-build",
          "name": "构建服务",
          "url": "docker-compose build",
          "description": "构建或重新构建服务"
        },
        {
          "id": "compose-ps",
          "name": "查看服务状态",
          "url": "docker-compose ps",
          "description": "列出所有服务状态"
        },
        {
          "id": "compose-logs",
          "name": "查看服务日志",
          "url": "docker-compose logs -f",
          "description": "跟踪所有服务日志"
        },
        {
          "id": "compose-restart",
          "name": "重启服务",
          "url": "docker-compose restart",
          "description": "重启所有服务"
        }
      ]
    },
    {
      "id": "nginx-config",
      "name": "Nginx 配置管理",
      "icon": "🌐",
      "order": 3,
      "sites": [
        {
          "id": "nginx-test",
          "name": "测试配置",
          "url": "nginx -t",
          "description": "测试 Nginx 配置文件语法"
        },
        {
          "id": "nginx-reload",
          "name": "重载配置",
          "url": "nginx -s reload",
          "description": "平滑重载配置文件"
        },
        {
          "id": "nginx-stop",
          "name": "停止 Nginx",
          "url": "nginx -s stop",
          "description": "快速停止 Nginx 服务"
        },
        {
          "id": "systemctl-start-nginx",
          "name": "启动服务",
          "url": "systemctl start nginx",
          "description": "使用 systemd 启动 Nginx"
        },
        {
          "id": "systemctl-enable-nginx",
          "name": "开机自启",
          "url": "systemctl enable nginx",
          "description": "设置 Nginx 开机自动启动"
        },
        {
          "id": "nginx-status",
          "name": "查看状态",
          "url": "systemctl status nginx",
          "description": "查看 Nginx 服务运行状态"
        },
        {
          "id": "nginx-log",
          "name": "查看错误日志",
          "url": "tail -f /var/log/nginx/error.log",
          "description": "实时跟踪 Nginx 错误日志"
        },
        {
          "id": "nginx-access-log",
          "name": "查看访问日志",
          "url": "tail -f /var/log/nginx/access.log",
          "description": "实时跟踪访问日志"
        }
      ]
    },
    {
      "id": "file-management",
      "name": "文件管理操作",
      "icon": "📁",
      "order": 4,
      "sites": [
        {
          "id": "ls-l",
          "name": "列出文件详情",
          "url": "ls -lah",
          "description": "显示所有文件的详细信息"
        },
        {
          "id": "cp-r",
          "name": "复制目录",
          "url": "cp -r source_dir destination_dir",
          "description": "递归复制整个目录"
        },
        {
          "id": "rm-rf",
          "name": "强制删除",
          "url": "rm -rf directory_or_file",
          "description": "强制删除文件或目录（慎用）"
        },
        {
          "id": "mkdir-p",
          "name": "创建多级目录",
          "url": "mkdir -p path/to/directory",
          "description": "创建目录及父目录"
        },
        {
          "id": "find-name",
          "name": "查找文件",
          "url": "find /path -name \"filename\"",
          "description": "按名称查找文件"
        },
        {
          "id": "grep-r",
          "name": "递归搜索内容",
          "url": "grep -r \"pattern\" /path",
          "description": "在目录下递归搜索文本"
        },
        {
          "id": "chmod",
          "name": "修改权限",
          "url": "chmod 755 file_or_directory",
          "description": "修改文件或目录权限"
        },
        {
          "id": "chown",
          "name": "修改所有者",
          "url": "chown user:group file_or_directory",
          "description": "修改文件或目录所有者"
        },
        {
          "id": "tar-czf",
          "name": "打包压缩",
          "url": "tar -czf archive.tar.gz directory/",
          "description": "创建 gzip 压缩的归档文件"
        },
        {
          "id": "tar-xzf",
          "name": "解压缩",
          "url": "tar -xzf archive.tar.gz",
          "description": "解压 gzip 压缩的归档文件"
        },
        {
          "id": "du-h",
          "name": "查看磁盘占用",
          "url": "du -sh /path",
          "description": "显示目录总大小"
        },
        {
          "id": "df-h",
          "name": "查看磁盘空间",
          "url": "df -h",
          "description": "显示文件系统磁盘空间使用情况"
        }
      ]
    },
    {
      "id": "system-monitor",
      "name": "系统监控命令",
      "icon": "📊",
      "order": 5,
      "sites": [
        {
          "id": "top",
          "name": "实时进程监控",
          "url": "top",
          "description": "实时显示系统进程和资源使用情况"
        },
        {
          "id": "htop",
          "name": "增强进程监控",
          "url": "htop",
          "description": "交互式的进程查看器（需安装）"
        },
        {
          "id": "ps-ef",
          "name": "查看进程列表",
          "url": "ps -ef | grep process_name",
          "description": "查找指定进程"
        },
        {
          "id": "kill",
          "name": "终止进程",
          "url": "kill -9 PID",
          "description": "强制终止指定进程"
        },
        {
          "id": "free-h",
          "name": "查看内存使用",
          "url": "free -h",
          "description": "以人类可读格式显示内存使用情况"
        },
        {
          "id": "netstat",
          "name": "查看网络连接",
          "url": "netstat -tulpn",
          "description": "查看所有监听端口和对应进程"
        },
        {
          "id": "ss",
          "name": "查看Socket统计",
          "url": "ss -tulpn",
          "description": "替代 netstat 的现代工具"
        },
        {
          "id": "uptime",
          "name": "查看系统运行时间",
          "url": "uptime",
          "description": "显示系统已运行时间和负载"
        },
        {
          "id": "uname",
          "name": "查看系统信息",
          "url": "uname -a",
          "description": "显示所有系统信息"
        }
      ]
    },
    {
      "id": "security",
      "name": "安全加固命令",
      "icon": "🔒",
      "order": 6,
      "sites": [
        {
          "id": "ufw-enable",
          "name": "启用防火墙",
          "url": "ufw enable",
          "description": "启用 UFW 防火墙"
        },
        {
          "id": "ufw-allow-ssh",
          "name": "允许 SSH 连接",
          "url": "ufw allow 22/tcp",
          "description": "允许 SSH 端口通过防火墙"
        },
        {
          "id": "ufw-status",
          "name": "查看防火墙状态",
          "url": "ufw status verbose",
          "description": "显示详细的防火墙规则"
        },
        {
          "id": "fail2ban-status",
          "name": "查看 Fail2ban 状态",
          "url": "fail2ban-client status",
          "description": "显示 Fail2ban 运行状态"
        },
        {
          "id": "passwd",
          "name": "修改密码",
          "url": "passwd username",
          "description": "修改指定用户的密码"
        },
        {
          "id": "useradd",
          "name": "创建用户",
          "url": "useradd -m -s /bin/bash username",
          "description": "创建新用户并设置家目录"
        },
        {
          "id": "sudo-visudo",
          "name": "编辑 sudo 权限",
          "url": "visudo",
          "description": "安全编辑 sudoers 文件"
        },
        {
          "id": "sshd-config",
          "name": "配置 SSH 服务",
          "url": "nano /etc/ssh/sshd_config",
          "description": "编辑 SSH 服务器配置文件"
        }
      ]
    },
    {
      "id": "backup",
      "name": "备份恢复命令",
      "icon": "💾",
      "order": 7,
      "sites": [
        {
          "id": "rsync-backup",
          "name": "Rsync 增量备份",
          "url": "rsync -avz source/ user@backup:/destination/",
          "description": "使用 rsync 进行增量备份"
        },
        {
          "id": "mysqldump",
          "name": "MySQL 备份",
          "url": "mysqldump -u user -p database > backup.sql",
          "description": "备份 MySQL 数据库"
        },
        {
          "id": "mysql-restore",
          "name": "MySQL 恢复",
          "url": "mysql -u user -p database < backup.sql",
          "description": "从备份恢复 MySQL 数据库"
        },
        {
          "id": "crontab-e",
          "name": "编辑定时任务",
          "url": "crontab -e",
          "description": "编辑当前用户的定时任务"
        },
        {
          "id": "crontab-l",
          "name": "查看定时任务",
          "url": "crontab -l",
          "description": "列出当前用户的定时任务"
        }
      ]
    },
    {
      "id": "deployment",
      "name": "部署发布命令",
      "icon": "🚀",
      "order": 8,
      "sites": [
        {
          "id": "git-clone",
          "name": "克隆仓库",
          "url": "git clone https://github.com/user/repo.git",
          "description": "克隆 Git 仓库到本地"
        },
        {
          "id": "git-pull",
          "name": "拉取更新",
          "url": "git pull origin main",
          "description": "拉取并合并远程仓库更新"
        },
        {
          "id": "npm-install",
          "name": "安装依赖",
          "url": "npm install",
          "description": "安装项目依赖"
        },
        {
          "id": "npm-build",
          "name": "构建项目",
          "url": "npm run build",
          "description": "构建生产版本"
        },
        {
          "id": "pm2-start",
          "name": "启动 Node 应用",
          "url": "pm2 start app.js",
          "description": "使用 PM2 启动应用"
        },
        {
          "id": "pm2-log",
          "name": "查看 PM2 日志",
          "url": "pm2 logs",
          "description": "查看 PM2 管理的日志"
        },
        {
          "id": "pm2-status",
          "name": "查看 PM2 状态",
          "url": "pm2 status",
          "description": "显示所有 PM2 进程状态"
        }
      ]
    },
    {
      "id": "network-diag",
      "name": "网络诊断工具",
      "icon": "🌐",
      "order": 9,
      "sites": [
        {
          "id": "ping",
          "name": "Ping 测试",
          "url": "ping -c 4 google.com",
          "description": "测试网络连通性"
        },
        {
          "id": "curl",
          "name": "HTTP 请求测试",
          "url": "curl -I https://example.com",
          "description": "查看 HTTP 响应头"
        },
        {
          "id": "wget",
          "name": "下载文件",
          "url": "wget https://example.com/file.zip",
          "description": "从 URL 下载文件"
        },
        {
          "id": "traceroute",
          "name": "路由追踪",
          "url": "traceroute google.com",
          "description": "追踪数据包路由路径"
        },
        {
          "id": "nslookup",
          "name": "DNS 查询",
          "url": "nslookup example.com",
          "description": "查询 DNS 记录"
        },
        {
          "id": "dig",
          "name": "详细 DNS 查询",
          "url": "dig example.com",
          "description": "显示详细的 DNS 信息"
        }
      ]
    },
    {
      "id": "dd-reinstall",
      "name": "DD 重装脚本",
      "icon": "💿",
      "order": 10,
      "sites": [
        {
          "id": "dd-leitbogioro",
          "name": "史上最强 DD 脚本（Debian 12）",
          "url": "wget --no-check-certificate -qO InstallNET.sh 'https://raw.githubusercontent.com/leitbogioro/Tools/master/Linux_reinstall/InstallNET.sh' && chmod a+x InstallNET.sh && bash InstallNET.sh -debian 12 -pwd '密码'",
          "description": "leitbogioro 一键重装 Debian 12 并设置密码"
        },
        {
          "id": "dd-moeclub",
          "name": "萌咖 DD 脚本",
          "url": "bash <(wget --no-check-certificate -qO- 'https://raw.githubusercontent.com/MoeClub/Note/master/InstallNET.sh') -d 11 -v 64 -p 密码 -port 端口 -a -firmware",
          "description": "MoeClub 重装脚本，可指定系统/架构/端口"
        },
        {
          "id": "dd-fcurrk",
          "name": "beta.gs 重装脚本",
          "url": "wget --no-check-certificate -O NewReinstall.sh https://raw.githubusercontent.com/fcurrk/reinstall/master/NewReinstall.sh && chmod a+x NewReinstall.sh && bash NewReinstall.sh",
          "description": "交互式选择系统的重装脚本"
        },
        {
          "id": "dd-windows",
          "name": "DD 安装 Windows 10",
          "url": "bash <(curl -sSL https://raw.githubusercontent.com/leitbogioro/Tools/master/Linux_reinstall/InstallNET.sh) -windows 10  -lang \"cn\"",
          "description": "使用史上最强 DD 脚本安装中文版 Windows 10（默认账户 Administrator / 密码 Teddysun.com）"
        },
        {
          "id": "win-activate",
          "name": "Windows 激活（PowerShell）",
          "url": "irm https://get.activated.win | iex",
          "description": "Win+R 输入 powershell 后运行"
        }
      ]
    },
    {
      "id": "bench-suite",
      "name": "综合测试脚本",
      "icon": "🧪",
      "order": 10,
      "sites": [
        {
          "id": "bench-sh",
          "name": "bench.sh",
          "url": "wget -qO- bench.sh | bash",
          "description": "经典综合性能测试脚本"
        },
        {
          "id": "lemonbench",
          "name": "LemonBench",
          "url": "wget -qO- https://raw.githubusercontent.com/LemonBench/LemonBench/main/LemonBench.sh | bash -s -- --fast",
          "description": "LemonBench 快速模式测试"
        },
        {
          "id": "rongheguai",
          "name": "融合怪",
          "url": "bash <(wget -qO- --no-check-certificate https://gitlab.com/spiritysdx/za/-/raw/main/ecs.sh)",
          "description": "功能全面的融合怪测试脚本"
        },
        {
          "id": "nodebench",
          "name": "NodeBench",
          "url": "bash <(curl -sL https://raw.githubusercontent.com/LloydAsp/NodeBench/main/NodeBench.sh)",
          "description": "NodeBench 综合测试"
        }
      ]
    },
    {
      "id": "performance-test",
      "name": "性能测试",
      "icon": "⚡",
      "order": 10,
      "sites": [
        {
          "id": "yabs-full",
          "name": "YABS 完整测试",
          "url": "curl -sL yabs.sh | bash",
          "description": "Geekbench + 磁盘 + 网络综合测试"
        },
        {
          "id": "yabs-i5",
          "name": "跳过网络，测 GB5",
          "url": "curl -sL yabs.sh | bash -s -- -i5",
          "description": "仅测 Geekbench 5 与磁盘"
        },
        {
          "id": "yabs-if5",
          "name": "跳过网络和磁盘，测 GB5",
          "url": "curl -sL yabs.sh | bash -s -- -if5",
          "description": "只测 Geekbench 5"
        },
        {
          "id": "yabs-5",
          "name": "改测 GB5 不测 GB6",
          "url": "curl -sL yabs.sh | bash -s -- -5",
          "description": "强制使用 Geekbench 5"
        }
      ]
    },
    {
      "id": "media-ip-test",
      "name": "流媒体及 IP 质量测试",
      "icon": "📺",
      "order": 10,
      "sites": [
        {
          "id": "unlock-media",
          "name": "流媒体解锁（最常用）",
          "url": "bash <(curl -L -s check.unlock.media)",
          "description": "检测流媒体解锁情况"
        },
        {
          "id": "media-check-place",
          "name": "原生检测脚本",
          "url": "bash <(curl -sL Media.Check.Place)",
          "description": "流媒体原生检测"
        },
        {
          "id": "tcp-quality",
          "name": "TQ TCP 质量测试",
          "url": "bash <(curl -fsSL https://raw.githubusercontent.com/ibsgss/TcpQuality/main/runTcpQuality.sh)",
          "description": "测试 TCP 连接质量"
        },
        {
          "id": "region-restriction-check",
          "name": "准确度最高（解锁检测）",
          "url": "bash <(curl -L -s https://github.com/1-stream/RegionRestrictionCheck/raw/main/check.sh)",
          "description": "RegionRestrictionCheck 解锁检测"
        },
        {
          "id": "ip-check-place",
          "name": "IP 质量体检脚本",
          "url": "bash <(curl -sL IP.Check.Place)",
          "description": "综合检测 IP 质量与风控"
        },
        {
          "id": "dns-unlock",
          "name": "一键修改解锁 DNS",
          "url": "wget https://raw.githubusercontent.com/Jimmyzxk/DNS-Alice-Unlock/refs/heads/main/dns-unlock.sh && bash dns-unlock.sh",
          "description": "DNS-Alice-Unlock 解锁 DNS"
        },
        {
          "id": "bbr-v3-tune",
          "name": "BBR v3 优化脚本",
          "url": "# 安装别名\nbash <(curl -fsSL \"https://raw.githubusercontent.com/Eric86777/vps-tcp-tune/main/install-alias.sh?$(date +%s)\")\n\n# 重新加载配置\nsource ~/.bashrc  # 或 source ~/.zshrc\n\n# 以后直接使用\nbbr",
          "description": "安装 bbr 命令别名以调用 vps-tcp-tune"
        }
      ]
    },
    {
      "id": "speedtest",
      "name": "测速脚本",
      "icon": "📡",
      "order": 10,
      "sites": [
        {
          "id": "speedtest-bash-icu",
          "name": "Speedtest",
          "url": "bash <(curl -sL bash.icu/speedtest)",
          "description": "一键测速"
        },
        {
          "id": "speedtest-taier",
          "name": "Taier",
          "url": "bash <(curl -sL res.yserver.ink/taier.sh)",
          "description": "Taier 测速脚本"
        },
        {
          "id": "speedtest-hyperspeed",
          "name": "hyperspeed",
          "url": "bash <(curl -Lso- https://bench.im/hyperspeed)",
          "description": "bench.im 高速测速"
        },
        {
          "id": "nws-global",
          "name": "全球测速",
          "url": "wget -qO- nws.sh | bash",
          "description": "NWS 全球节点测速"
        },
        {
          "id": "nws-region",
          "name": "区域速度测试",
          "url": "wget -qO- nws.sh | bash -s -- -r region_name",
          "description": "指定区域测速，region_name 替换为区域名"
        },
        {
          "id": "nws-ping-route",
          "name": "Ping 和路由测试",
          "url": "wget -qO- nws.sh | bash -s -- -rt [region]",
          "description": "测试指定区域的 Ping 与路由"
        }
      ]
    },
    {
      "id": "backtrace",
      "name": "回程测试",
      "icon": "🔙",
      "order": 10,
      "sites": [
        {
          "id": "backtrace-simple",
          "name": "直接显示回程（小白用）",
          "url": "curl https://raw.githubusercontent.com/ludashi2020/backtrace/main/install.sh -sSf | sh",
          "description": "一键查看回程路由"
        },
        {
          "id": "autotrace",
          "name": "回程详细测试（推荐）",
          "url": "wget -N --no-check-certificate https://raw.githubusercontent.com/Chennhaoo/Shell_Bash/master/AutoTrace.sh && chmod +x AutoTrace.sh && bash AutoTrace.sh",
          "description": "AutoTrace 详细回程测试"
        },
        {
          "id": "testrace",
          "name": "testrace 回程测试",
          "url": "wget https://ghproxy.com/https://raw.githubusercontent.com/vpsxb/testrace/main/testrace.sh -O testrace.sh && bash testrace.sh",
          "description": "通过 ghproxy 加速下载的回程测试"
        }
      ]
    },
    {
      "id": "function-scripts",
      "name": "功能脚本",
      "icon": "🛠️",
      "order": 10,
      "sites": [
        {
          "id": "add-swap",
          "name": "添加 SWAP",
          "url": "wget https://www.moerats.com/usr/shell/swap.sh && bash swap.sh",
          "description": "一键添加交换分区"
        },
        {
          "id": "fail2ban-install",
          "name": "Fail2ban 安装",
          "url": "wget --no-check-certificate https://raw.githubusercontent.com/FunctionClub/Fail2ban/master/fail2ban.sh && bash fail2ban.sh 2>&1 | tee fail2ban.log",
          "description": "一键安装 Fail2ban 防暴力破解"
        },
        {
          "id": "bbr-enable",
          "name": "一键开启 BBR",
          "url": "echo \"net.core.default_qdisc=fq\" >> /etc/sysctl.conf\necho \"net.ipv4.tcp_congestion_control=bbr\" >> /etc/sysctl.conf\nsysctl -p\nsysctl net.ipv4.tcp_available_congestion_control\nlsmod | grep bbr",
          "description": "适用于较新的 Debian、Ubuntu"
        },
        {
          "id": "tcp-bbr-multi",
          "name": "多功能 BBR 安装脚本",
          "url": "wget -N --no-check-certificate \"https://gist.github.com/zeruns/a0ec603f20d1b86de6a774a8ba27588f/raw/4f9957ae23f5efb2bb7c57a198ae2cffebfb1c56/tcp.sh\" && chmod +x tcp.sh && ./tcp.sh",
          "description": "zeruns 提供的多内核加速脚本"
        },
        {
          "id": "tcpx",
          "name": "锐速 / BBRPLUS / BBR2 / BBR3",
          "url": "wget -O tcpx.sh \"https://github.com/ylx2016/Linux-NetSpeed/raw/master/tcpx.sh\" && chmod +x tcpx.sh && ./tcpx.sh",
          "description": "Linux-NetSpeed 多加速内核菜单"
        },
        {
          "id": "tcp-window-tune",
          "name": "TCP 窗口调优",
          "url": "wget http://sh.nekoneko.cloud/tools.sh -O tools.sh && bash tools.sh",
          "description": "一键优化 TCP 窗口"
        },
        {
          "id": "add-warp",
          "name": "添加 WARP",
          "url": "wget -N https://gitlab.com/fscarmen/warp/-/raw/main/menu.sh && bash menu.sh [option] [lisence/url/token]",
          "description": "fscarmen WARP 菜单安装"
        },
        {
          "id": "port25-test",
          "name": "25 端口开放测试",
          "url": "telnet smtp.aol.com 25",
          "description": "检测出站 25 端口是否被封"
        }
      ]
    },
    {
      "id": "one-click-install",
      "name": "一键安装环境及软件",
      "icon": "📦",
      "order": 10,
      "sites": [
        {
          "id": "install-docker",
          "name": "Docker",
          "url": "bash <(curl -sL 'https://get.docker.com')",
          "description": "官方一键安装 Docker"
        },
        {
          "id": "install-python",
          "name": "Python",
          "url": "curl -O https://raw.githubusercontent.com/lx969788249/lxspacepy/master/pyinstall.sh && chmod +x pyinstall.sh && ./pyinstall.sh",
          "description": "一键安装 Python 环境"
        },
        {
          "id": "install-iperf3",
          "name": "iperf3",
          "url": "apt install iperf3",
          "description": "安装内网/专线测速工具"
        },
        {
          "id": "install-realm",
          "name": "realm",
          "url": "bash <(curl -L https://raw.githubusercontent.com/zhouh047/realm-oneclick-install/main/realm.sh) -i",
          "description": "一键安装 realm 端口转发"
        },
        {
          "id": "install-gost",
          "name": "gost",
          "url": "wget --no-check-certificate -O gost.sh https://raw.githubusercontent.com/qqrrooty/EZgost/main/gost.sh && chmod +x gost.sh && ./gost.sh",
          "description": "EZgost 一键安装 gost"
        },
        {
          "id": "install-aurora-panel",
          "name": "极光面板",
          "url": "bash <(curl -fsSL https://raw.githubusercontent.com/Aurora-Admin-Panel/deploy/main/install.sh)",
          "description": "一键部署极光面板"
        },
        {
          "id": "install-nezha",
          "name": "哪吒监控",
          "url": "curl -L https://raw.githubusercontent.com/naiba/nezha/master/script/install.sh  -o nezha.sh && chmod +x nezha.sh && sudo ./nezha.sh",
          "description": "一键安装哪吒监控 Agent"
        },
        {
          "id": "install-warp",
          "name": "WARP",
          "url": "wget -N https://gitlab.com/fscarmen/warp/-/raw/main/menu.sh && bash menu.sh",
          "description": "fscarmen WARP 菜单"
        },
        {
          "id": "install-aria2",
          "name": "Aria2",
          "url": "wget -N git.io/aria2.sh && chmod +x aria2.sh && ./aria2.sh",
          "description": "一键安装 Aria2 下载器"
        },
        {
          "id": "install-bt",
          "name": "宝塔面板",
          "url": "wget -O install.sh http://v7.hostcli.com/install/install-ubuntu_6.0.sh && sudo bash install.sh",
          "description": "Ubuntu 安装宝塔面板"
        },
        {
          "id": "install-pve",
          "name": "PVE 虚拟化",
          "url": "bash <(wget -qO- --no-check-certificate https://raw.githubusercontent.com/oneclickvirt/pve/main/scripts/build_backend.sh)",
          "description": "一键部署 Proxmox VE"
        },
        {
          "id": "install-argox",
          "name": "Argox",
          "url": "bash <(wget -qO- https://raw.githubusercontent.com/fscarmen/argox/main/argox.sh)",
          "description": "fscarmen Argox 脚本"
        }
      ]
    },
    {
      "id": "all-in-one-scripts",
      "name": "综合功能脚本",
      "icon": "🧰",
      "order": 10,
      "sites": [
        {
          "id": "kejilion",
          "name": "科技lion",
          "url": "apt update -y  && apt install -y curl\n\nbash <(curl -sL kejilion.sh)",
          "description": "科技lion 多功能脚本盒子"
        },
        {
          "id": "sky-box",
          "name": "SKY-BOX",
          "url": "wget -O box.sh https://raw.githubusercontent.com/BlueSkyXN/SKY-BOX/main/box.sh && chmod +x box.sh && clear && ./box.sh",
          "description": "BlueSkyXN 多功能工具箱"
        }
      ]
    },
    {
      "id": "dufu-scripts",
      "name": "杜甫检测脚本",
      "icon": "🔍",
      "order": 10,
      "sites": [
        {
          "id": "sick-onl",
          "name": "SICK 检测",
          "url": "curl -sL https://sick.onl | bash",
          "description": "杜甫机器检测脚本"
        },
        {
          "id": "aniverse-a",
          "name": "Aniverse 检测",
          "url": "wget https://github.com/Aniverse/A/raw/i/a && bash a",
          "description": "Aniverse a 检测脚本"
        },
        {
          "id": "dufu-nws",
          "name": "nws 测速",
          "url": "wget -qO- nws.sh | bash",
          "description": "NWS 测速"
        },
        {
          "id": "dufu-dd",
          "name": "杜甫 DD 重装（下载并开始）",
          "url": "# 下载脚本\nwget --no-check-certificate -qO InstallNET.sh 'https://raw.githubusercontent.com/leitbogioro/Tools/master/Linux_reinstall/InstallNET.sh' && chmod a+x InstallNET.sh\n\n# 开始 dd\nbash InstallNET.sh -debian 12",
          "description": "下载 InstallNET.sh 后重装 Debian 12"
        },
        {
          "id": "dufu-dd-raid",
          "name": "杜甫指定 RAID DD",
          "url": "bash InstallNET.sh -debian 12 -raid \"0\"",
          "description": "重装时指定 RAID 级别"
        },
        {
          "id": "dufu-dd-network",
          "name": "杜甫指定网络 DD",
          "url": "bash InstallNET.sh -debian 12 --ip-addr 139.162.52.1 --ip-mask 24 --ip-gate 139.162.52.1 --ip6-addr 2a07:e040:2:1d3::1 --ip6-gate 2a07:e040::1 --ip6-mask 32",
          "description": "重装时手动指定 IPv4/IPv6 网络参数"
        },
        {
          "id": "dufu-dd-pwd",
          "name": "杜甫指定密码 DD",
          "url": "bash InstallNET.sh -debian 12 -pwd 'password'",
          "description": "重装时指定 root 密码"
        },
        {
          "id": "sick-hardware-info",
          "name": "硬件信息检测",
          "url": "curl -sL https://raw.githubusercontent.com/Yuri-NagaSaki/SICK/refs/heads/main/hardware_info.sh | bash -s -- -cn",
          "description": "中文输出硬件配置信息"
        },
        {
          "id": "disable-ipv6",
          "name": "禁用 IPv6",
          "url": "# 向配置文件写入禁用 IPv6 的规则\necho \"net.ipv6.conf.all.disable_ipv6 = 1\" >> /etc/sysctl.conf\necho \"net.ipv6.conf.default.disable_ipv6 = 1\" >> /etc/sysctl.conf\necho \"net.ipv6.conf.lo.disable_ipv6 = 1\" >> /etc/sysctl.conf\n\n# 让配置立即生效\nsysctl -p",
          "description": "通过 sysctl 禁用 IPv6"
        }
      ]
    }
  ],
  "title": "VPS 助手",
  "search": "bing"
}
