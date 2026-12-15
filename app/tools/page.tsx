import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Windows 工具',
  description: '在临时使用的 Windows 电脑上安装并配置便携版 v2rayN。',
})

export default function ToolsPage() {
  const basePath = process.env.BASE_PATH || ''

  return (
    <section lang="zh-CN" className="max-w-2xl py-10 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Windows 工具</h1>
      <div className="mt-8 rounded-2xl border border-gray-200 p-6 dark:border-gray-700 sm:p-8">
        <h2 className="text-xl font-semibold sm:text-2xl">v2rayN 便携版</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          适用于临时使用的 Windows 10 或 11
          电脑（x64）。打开启动器并输入访问码后，程序会自动下载、导入配置并启动。
        </p>
        <a
          href={`${basePath}/downloads/setup-v2rayn.cmd`}
          download
          aria-describedby="windows-setup-instructions"
          className="mt-6 inline-flex rounded-lg bg-gray-900 px-4 py-3 text-sm font-semibold text-white hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300 dark:focus-visible:outline-gray-100"
        >
          下载 Windows 一键安装
        </a>
        <p
          id="windows-setup-instructions"
          className="mt-3 text-sm text-gray-600 dark:text-gray-300"
        >
          下载后双击 <code>setup-v2rayn.cmd</code>。用完先从系统托盘退出
          v2rayN，让启动器清理临时文件。
        </p>
      </div>
    </section>
  )
}
