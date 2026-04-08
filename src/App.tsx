/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { formatWeeklyReport } from "@/src/services/geminiService";
import { Copy, FileText, Loader2, RefreshCcw, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFormat = async () => {
    if (!input.trim()) {
      toast.error("请输入工作回顾内容");
      return;
    }

    setIsLoading(true);
    try {
      const formatted = await formatWeeklyReport(input);
      setOutput(formatted);
      toast.success("格式化成功！");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "格式化失败");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    toast.success("已复制到剪贴板");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="mb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 mb-4 bg-white rounded-2xl shadow-sm border border-gray-100"
          >
            <FileText className="w-8 h-8 text-blue-600" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-2"
          >
            <span>周报格式化助手</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-lg mx-auto"
          >
            <span>将凌乱的工作回顾一键转换为飞书/钉钉标准周报格式</span>
          </motion.p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-none shadow-xl shadow-gray-200/50 bg-white overflow-hidden">
              <CardHeader className="pb-4 border-b border-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold"><span>本周工作回顾</span></CardTitle>
                    <CardDescription><span>粘贴您的自然语言工作记录</span></CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={clearAll}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    title="清空内容"
                  >
                    <RefreshCcw className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <Textarea
                  placeholder="例如：本周完成了大霸王车辆验收，车况正常，记录了擦伤情况并同步到群里。另外接收了杨静移交的交接任务..."
                  className="min-h-[400px] resize-none border-none focus-visible:ring-0 p-0 text-base leading-relaxed placeholder:text-gray-300"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <div className="mt-6">
                  <Button
                    onClick={handleFormat}
                    disabled={isLoading || !input.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-xl text-base font-medium transition-all active:scale-[0.98]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        <span>正在智能格式化...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-5 w-5" />
                        <span>一键格式化</span>
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-none shadow-xl shadow-gray-200/50 bg-white overflow-hidden h-full">
              <CardHeader className="pb-4 border-b border-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold"><span>格式化结果</span></CardTitle>
                    <CardDescription><span>可直接复制到周报表单</span></CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    disabled={!output}
                    className="border-gray-200 hover:bg-gray-50 rounded-lg"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    <span>复制</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <AnimatePresence mode="wait">
                  {output ? (
                    <motion.div
                      key="output-container"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="whitespace-pre-wrap text-base leading-relaxed text-gray-700 font-mono bg-gray-50/50 p-4 rounded-xl border border-gray-100 min-h-[448px]"
                      translate="no"
                    >
                      <span key="output-text">{output}</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder-container"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center min-h-[448px] text-gray-300 border-2 border-dashed border-gray-100 rounded-xl"
                    >
                      <FileText className="w-12 h-12 mb-4 opacity-20" />
                      <p><span>等待格式化内容...</span></p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        </main>

        {/* Footer Info */}
        <footer className="mt-16 text-center text-sm text-gray-400">
          <p><span>© 2026 周报格式化助手 · 基于 Gemini 3.0 强力驱动</span></p>
        </footer>
      </div>
      <Toaster position="top-center" />
    </div>
  );
}
