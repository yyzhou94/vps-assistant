export const mockData = {
  "categories": [
    {
      "id": "dd-reinstall",
      "name": "DD 重装脚本",
      "icon": "💿",
      "order": 0,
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
      "order": 1,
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
      "order": 2,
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
      "order": 3,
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
      "order": 4,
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
      "order": 5,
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
      "order": 6,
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
      "order": 7,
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
        },
        {
          "id": "install-v2ray-agent",
          "name": "v2ray-agent 一键安装",
          "url": "wget -P /root -N --no-check-certificate \"https://raw.githubusercontent.com/mack-a/v2ray-agent/master/install.sh\" && chmod 700 /root/install.sh && /root/install.sh",
          "description": "mack-a v2ray-agent 代理脚本一键安装"
        }
      ]
    },
    {
      "id": "all-in-one-scripts",
      "name": "综合功能脚本",
      "icon": "🧰",
      "order": 8,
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
      "order": 9,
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
    },
    {
      "id": "pt-seedbox",
      "name": "PT 刷流与做种脚本",
      "icon": "📥",
      "order": 10,
      "sites": [
        {
          "id": "dedicated-seedbox-install",
          "name": "Dedicated-Seedbox 一键安装（VPS/独立机）",
          "url": "bash <(wget -qO- https://raw.githubusercontent.com/jerry048/Dedicated-Seedbox/main/Install.sh) \\\n  --user jerry048 \\\n  --password 'REPLACE_WITH_A_STRONG_PASSWORD' \\\n  --source static \\\n  --qb-version 5.3.1 \\\n  --libtorrent-version v2.1.3 \\\n  --components qbittorrent,tuning,bbr \\\n  --bbr-algo bbrw",
          "description": "安装 qBittorrent 5.3.1 + BBRw 做种盒子，需替换用户名与密码"
        },
        {
          "id": "dedicated-seedbox-rootless",
          "name": "Dedicated-Seedbox 非 root 安装",
          "url": "bash <(wget -qO- https://raw.githubusercontent.com/jerry048/Dedicated-Seedbox/main/Install.sh) \\\n  --rootless \\\n  --webui-username jerry048 \\\n  --password 'REPLACE_WITH_A_STRONG_PASSWORD' \\\n  --source static \\\n  --qb-version 5.3.1 \\\n  --libtorrent-version v2.1.3",
          "description": "共享/无 root 账号，仅安装 qBittorrent"
        },
        {
          "id": "seedboxctl-status",
          "name": "seedboxctl 状态检查",
          "url": "seedboxctl status",
          "description": "查看 Dedicated-Seedbox 托管服务运行状态"
        },
        {
          "id": "seedboxctl-restart",
          "name": "重启 qBittorrent",
          "url": "sudo seedboxctl qbittorrent restart --user jerry048",
          "description": "重启由 seedboxctl 管理的 qBittorrent"
        },
        {
          "id": "vertex-oneclick",
          "name": "Vertex 一键安装（VPS）",
          "url": "apt update -y &&\napt upgrade -y &&\napt install apparmor apparmor-utils -y &&\napt install curl -y &&\ncurl -fsSL https://get.docker.com -o get-docker.sh &&\nsh get-docker.sh &&\ntimedatectl set-timezone Asia/Shanghai &&\nmkdir -p /root/vertex &&\nchmod 777 /root/vertex &&\ndocker run -d --name vertex --restart unless-stopped --network host -v /root/vertex:/vertex -e TZ=Asia/Shanghai lswl/vertex:stable",
          "description": "推荐 Debian 11 纯净系统，Docker Host 网络，访问 主机IP:3000"
        },
        {
          "id": "vertex-docker",
          "name": "Vertex Docker 手动安装",
          "url": "docker pull lswl/vertex-base:latest\ndocker run -d \\\n  --name vertex \\\n  -v /root/vertex:/vertex \\\n  -p 3000:3000 \\\n  -e TZ=Asia/Shanghai \\\n  --restart unless-stopped \\\n  lswl/vertex:stable",
          "description": "先拉底包再启动功能包，映射 3000 端口"
        },
        {
          "id": "vertex-password",
          "name": "查看 Vertex 初始密码",
          "url": "more /root/vertex/data/password",
          "description": "面板用户名 admin，登录后请立即修改密码"
        }
      ]
    }
  ],
  "title": "VPS 助手",
  "search": "bing"
}
