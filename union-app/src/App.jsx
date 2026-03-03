import React, { useState } from 'react';
import { 
  Home, 
  Camera, 
  CalendarCheck, 
  BarChart3, 
  ShieldCheck, 
  FileText, 
  ChevronRight, 
  Activity, 
  CheckCircle2,
  AlertTriangle,
  Gift,
  BadgeCent,
  HeartPulse,
  ListOrdered,
  Coffee,
  Umbrella,
  Landmark,
  Syringe,
  Stethoscope,
  Zap,
  Leaf,
  Lock,
  ScanSearch
} from 'lucide-react';

export default function UnionNavigatorApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [isScanning, setIsScanning] = useState(false);
  const [welfareCategory, setWelfareCategory] = useState('preventive'); // 'preventive' (治未病) or 'disease' (疾病专项)
  const [hasScanned, setHasScanned] = useState(false); // 记录是否已上传过病历/处方

  const handleScanClick = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setHasScanned(true); // 扫描成功，解锁疾病专项
      setWelfareCategory('disease'); // 自动切换到疾病专项目录
      setActiveTab('result'); // 跳转到测算结果页
    }, 1500);
  };

  // 抽出【专属福利库】组件，以便在首页和独立菜单栏中复用
  const renderWelfareLibrary = () => (
    <div className="mt-2">
      <div className="flex p-1 bg-gray-200 rounded-xl mb-4">
        <button 
          onClick={() => setWelfareCategory('preventive')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${welfareCategory === 'preventive' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500'}`}
        >
          治未病专区 (4)
        </button>
        <button 
          onClick={() => setWelfareCategory('disease')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${welfareCategory === 'disease' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
        >
          疾病专项福利 {hasScanned ? '(5)' : '🔒'}
        </button>
      </div>
      
      {/* 1. 治未病福利列表 (健康人专属，无需解锁) */}
      {welfareCategory === 'preventive' && (
        <div className="space-y-3 animate-in slide-in-from-left-4 duration-300">
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mr-3">
                <Stethoscope className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">专项高危疾病早筛</p>
                <p className="text-xs text-gray-400">肺结节/消化道肿瘤基因检测</p>
              </div>
            </div>
            <button className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">免费预约</button>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                <Syringe className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">职工及家属疫苗福利</p>
                <p className="text-xs text-gray-400">流感/带状疱疹/HPV特供</p>
              </div>
            </div>
            <p className="text-sm font-bold text-blue-600">工会直补</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-orange-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mr-3">
                <Zap className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">员工精力与抗压管理</p>
                <p className="text-xs text-gray-400">知名睡眠与营养专家指导</p>
              </div>
            </div>
            <p className="text-sm font-bold text-orange-600">在线 1V1</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-green-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mr-3">
                <Leaf className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">中医“治未病”养生专区</p>
                <p className="text-xs text-gray-400">节气膏方/理疗/三伏贴特约</p>
              </div>
            </div>
            <p className="text-sm font-bold text-green-700">专属折扣</p>
          </div>

        </div>
      )}

      {/* 2. 疾病专项福利列表 (生病人群，需AI识别解锁) */}
      {welfareCategory === 'disease' && !hasScanned && (
        <div className="animate-in slide-in-from-right-4 duration-300">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-dashed border-blue-300 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="w-8 h-8 text-blue-400" />
            </div>
            <h4 className="font-bold text-gray-800 mb-2">疾病专属福利已锁定</h4>
            <p className="text-xs text-gray-500 mb-5 leading-relaxed">
              请上传您的确诊证明与处方单。<br/>
              AI 将根据您的真实病情，为您精准匹配药企援助金、商保直赔及工会兜底资金。
            </p>
            <button 
              onClick={handleScanClick}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center shadow-md active:bg-blue-700 transition"
            >
              {isScanning ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Camera className="w-5 h-5 mr-2" />
                  拍照上传，智能找福利
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* 疾病专项已解锁状态 */}
      {welfareCategory === 'disease' && hasScanned && (
        <div className="space-y-3 animate-in fade-in duration-300">
          <div className="bg-green-50 text-green-700 text-xs p-2 rounded-lg flex items-center justify-center border border-green-200 mb-2">
            <CheckCircle2 className="w-4 h-4 mr-1" /> 已根据您的「2型糖尿病并发高危」智能匹配
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">基本医保/门诊统筹</p>
                <p className="text-xs text-gray-400">底层结算，持卡即报</p>
              </div>
            </div>
            <p className="text-sm font-bold text-blue-600">最高 ¥2万/年</p>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-2xl shadow-sm border border-red-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-3">
                <BadgeCent className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-red-800">药品患者援助项目专区</p>
                <p className="text-xs text-red-500">已激活首处方高额补贴</p>
              </div>
            </div>
            <button onClick={() => setActiveTab('result')} className="text-xs bg-red-500 text-white px-2 py-1 rounded">去核销</button>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center mr-3">
                <Umbrella className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">商业险与惠民保直赔</p>
                <p className="text-xs text-gray-400">已接入本地惠民保网络</p>
              </div>
            </div>
            <p className="text-sm font-bold text-purple-600">待理赔评估</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mr-3">
                <Activity className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">工会大病/慢病互助金</p>
                <p className="text-xs text-gray-400">兜底报销自付部分的20%</p>
              </div>
            </div>
            <p className="text-sm font-bold text-orange-600">剩余 ¥1,500</p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mr-3">
                <Landmark className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">年度大病医疗退税</p>
                <p className="text-xs text-gray-400">个税汇算清缴专属申报</p>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-500">自动记账</p>
          </div>

        </div>
      )}
    </div>
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="w-full max-w-[400px] h-[800px] bg-gray-50 rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative border-8 border-gray-900">
        
        <div className="h-6 w-full bg-blue-600 flex justify-center items-center">
          <div className="w-1/3 h-4 bg-black rounded-b-xl"></div>
        </div>

        <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
          
          {/* 页面一：主页 Dashboard */}
          {activeTab === 'home' && (
            <div className="animate-in fade-in duration-300">
              <div className="bg-blue-600 rounded-b-3xl p-6 text-white shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-xl border-2 border-blue-200">
                      李
                    </div>
                    <div>
                      <h2 className="text-lg font-bold">李建国，您好</h2>
                      <p className="text-blue-100 text-sm flex items-center">
                        <ShieldCheck className="w-3 h-3 mr-1" /> 北京市总工会会员
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-800 font-bold text-lg flex items-center">
                    <Gift className="w-5 h-5 mr-2 text-blue-600" /> 
                    专属福利库
                  </h3>
                  <button onClick={() => setActiveTab('welfare')} className="text-xs text-blue-500 font-bold">查看全部</button>
                </div>
                {renderWelfareLibrary()}
              </div>
            </div>
          )}

          {/* 页面二：福利大厅 (独立的福利页面) */}
          {activeTab === 'welfare' && (
            <div className="animate-in fade-in duration-300">
              <div className="bg-white pt-6 pb-2 px-5 border-b sticky top-0 z-10">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Gift className="w-6 h-6 text-blue-600 mr-2" />
                  福利大厅
                </h2>
                <p className="text-xs text-gray-500 mt-1">汇聚医保、商保、工会及药企援助资源</p>
              </div>
              <div className="px-5 mt-4">
                {renderWelfareLibrary()}
              </div>
            </div>
          )}

          {/* 页面三：测算规划结果页 (AI智能核销顺序) */}
          {activeTab === 'result' && (
            <div className="animate-in slide-in-from-bottom-8 duration-300">
              <div className="bg-white pt-6 pb-4 px-5 border-b sticky top-0 z-10 flex justify-between items-center shadow-sm">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-2" />
                  AI规划完成
                </h2>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-bold flex items-center">
                  <ListOrdered className="w-3 h-3 mr-1" /> 诊疗顺序已优化
                </span>
              </div>

              <div className="px-5 py-4 space-y-5">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-3 border-b pb-2">AI 诊断与准入审核 (非医学诊断)</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">确诊疾病：</span>
                      <span className="font-medium text-right text-gray-800">2型糖尿病并发心血管高危</span>
                    </div>
                  </div>
                  <div className="mt-3 bg-yellow-50 border border-yellow-200 p-3 rounded-lg flex items-start">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-800 leading-relaxed">
                      系统检测到您的诊断符合某头部药企最新 GLP-1 创新药补贴标准。<strong className="text-red-600">建议您咨询医生是否适合该疗法</strong>，若开具处方，请严格按以下【最优理赔顺序】核销。
                    </p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-bl-lg font-bold">AI 最优资金排序</div>
                  <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                    <ListOrdered className="w-4 h-4 mr-1 text-blue-600" />
                    规范用药与理赔时间轴
                  </h3>
                  
                  <div className="space-y-0 relative before:absolute before:inset-0 before:ml-[13px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                    
                    <div className="relative flex items-center justify-between mb-4 pl-8">
                      <div className="absolute left-0 w-7 h-7 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                        <span className="text-xs font-bold text-gray-500">起</span>
                      </div>
                      <span className="text-sm text-gray-500">药品指导总价</span>
                      <span className="text-sm font-bold text-gray-800">¥ 3,000.00</span>
                    </div>

                    <div className="relative flex items-center justify-between mb-4 pl-8">
                      <div className="absolute left-0 w-7 h-7 bg-green-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10">
                        <span className="text-xs font-bold text-white">1</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-800 block">基本医保门诊统筹</span>
                        <span className="text-[10px] text-gray-400">医院底层刷卡</span>
                      </div>
                      <span className="text-sm font-bold text-green-600">- ¥ 1,500.00</span>
                    </div>

                    <div className="relative flex items-center justify-between mb-4 pl-8">
                      <div className="absolute left-0 w-7 h-7 bg-red-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10">
                        <span className="text-xs font-bold text-white">2</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-800 block">药品患者援助项目</span>
                        <span className="text-[10px] text-gray-400">核销电子援助码抵扣</span>
                      </div>
                      <span className="text-sm font-bold text-red-500">- ¥ 500.00</span>
                    </div>

                    <div className="relative flex items-center justify-between mb-4 pl-8">
                      <div className="absolute left-0 w-7 h-7 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10">
                        <span className="text-xs font-bold text-white">3</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-800 block">商业险/惠民保补充理赔</span>
                        <span className="text-[10px] text-gray-400">冲抵大额免赔</span>
                      </div>
                      <span className="text-sm font-bold text-purple-600">- ¥ 400.00</span>
                    </div>

                    <div className="relative flex items-center justify-between mb-4 pl-8">
                      <div className="absolute left-0 w-7 h-7 bg-orange-400 rounded-full border-2 border-white flex items-center justify-center shadow-sm z-10">
                        <span className="text-xs font-bold text-white">4</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-800 block">工会互助金兜底</span>
                        <span className="text-[10px] text-gray-400">最终兜底报销</span>
                      </div>
                      <span className="text-sm font-bold text-orange-500">- ¥ 200.00</span>
                    </div>

                  </div>

                  <div className="mt-4 pt-4 border-t-2 border-gray-800 flex justify-between items-end bg-gray-50 -mx-4 -mb-4 p-4 rounded-b-2xl">
                    <div>
                      <span className="block text-xs text-gray-500">系统测算，您的最终预估自付</span>
                      <span className="block text-xs text-blue-600 font-bold">合规规避起付线冲突，利益最大化</span>
                    </div>
                    <span className="text-3xl font-bold text-gray-900">¥ 400<span className="text-base font-normal">.00</span></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 页面四：报销管家页 */}
          {activeTab === 'tasks' && (
             <div className="animate-in fade-in duration-300 p-5">
             <div className="mb-6 border-b pb-4">
               <h2 className="text-xl font-bold text-gray-800 flex items-center">
                 <FileText className="w-6 h-6 text-indigo-600 mr-2" />
                 报销追踪管家
               </h2>
               <p className="text-xs text-gray-500 mt-1">理赔流转进度与随访日历</p>
             </div>
             
             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
               <div className="relative border-l-2 border-gray-200 ml-3 space-y-6">
                 <div className="relative">
                   <div className="absolute -left-4 w-6 h-6 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                     <CheckCircle2 className="w-3 h-3 text-white" />
                   </div>
                   <div className="pl-6">
                     <p className="text-sm font-bold text-gray-800">药企援助项目核销</p>
                     <p className="text-xs text-gray-500">已于 10月12日 完成抵扣 ¥500</p>
                   </div>
                 </div>
                 <div className="relative">
                   <div className="absolute -left-4 w-6 h-6 bg-purple-500 rounded-full border-4 border-white"></div>
                   <div className="pl-6">
                     <p className="text-sm font-bold text-purple-600">商保/工会理赔流转中</p>
                     <p className="text-xs text-gray-500 mb-2">AI已自动提取您的购药发票，分发至审核中心</p>
                     <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded">预计3日内打款</span>
                   </div>
                 </div>
                 <div className="relative">
                   <div className="absolute -left-4 w-6 h-6 bg-slate-300 rounded-full border-4 border-white"></div>
                   <div className="pl-6 opacity-60">
                     <p className="text-sm font-bold text-slate-700">大病退税额度记账</p>
                     <p className="text-xs text-gray-500">本笔已累加至您的年度个税台账</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
          )}
          
          {/* 页面五：工会看板 */}
          {activeTab === 'b2b' && (
             <div className="animate-in fade-in duration-300 p-5 bg-slate-900 min-h-full text-white pb-24">
             <h2 className="text-xl font-bold mb-2 flex items-center">
               <BarChart3 className="w-6 h-6 mr-2 text-blue-400" />
               工会专属控制台
             </h2>
             <p className="text-slate-400 text-xs mb-6">年度职工健康资产与减负大屏</p>

             {/* 核心指标：外界资金争取 */}
             <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700 mb-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-1 rounded-bl-lg">核心成效</div>
               <p className="text-slate-400 text-xs mb-1">为职工争取外部额外资金汇总</p>
               <div className="flex items-baseline mb-4">
                 <span className="text-3xl font-bold text-emerald-400 mr-1">¥ 324.5</span>
                 <span className="text-sm text-emerald-500">万</span>
               </div>

               <div className="grid grid-cols-2 gap-4 border-t border-slate-700 pt-4 mt-2">
                 <div>
                   <p className="text-slate-400 text-[10px] mb-1">深度覆盖慢病职工</p>
                   <p className="text-lg font-bold text-white">1,250<span className="text-xs font-normal text-slate-500 ml-1">人</span></p>
                 </div>
                 <div>
                   <p className="text-slate-400 text-[10px] mb-1">人均自费减负</p>
                   <p className="text-lg font-bold text-blue-400">-¥ 2,596<span className="text-xs font-normal text-slate-500 ml-1">/人</span></p>
                 </div>
               </div>
             </div>

             {/* 福利通道激活率 (Adoption) */}
             <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700 mb-6">
               <h3 className="text-sm font-bold text-slate-200 mb-4 flex items-center">
                 <Activity className="w-4 h-4 mr-2 text-indigo-400" />
                 各项福利通道激活与使用率
               </h3>
               <div className="space-y-4">
                 <div>
                   <div className="flex justify-between text-xs mb-1">
                     <span className="text-slate-300">药品援助项目 (PAP)</span>
                     <span className="text-red-400 font-bold">68%</span>
                   </div>
                   <div className="w-full bg-slate-700 rounded-full h-1.5">
                     <div className="bg-red-400 h-1.5 rounded-full" style={{ width: '68%' }}></div>
                   </div>
                 </div>

                 <div>
                   <div className="flex justify-between text-xs mb-1">
                     <span className="text-slate-300">商保/惠民保补充理赔</span>
                     <span className="text-purple-400 font-bold">45%</span>
                   </div>
                   <div className="w-full bg-slate-700 rounded-full h-1.5">
                     <div className="bg-purple-400 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                   </div>
                 </div>

                 <div>
                   <div className="flex justify-between text-xs mb-1">
                     <span className="text-slate-300">工会互助金兜底报销</span>
                     <span className="text-orange-400 font-bold">78%</span>
                   </div>
                   <div className="w-full bg-slate-700 rounded-full h-1.5">
                     <div className="bg-orange-400 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
          )}

        </div>

        {/* 底部导航栏：全新重构的患者流 Navigation */}
        <div className="absolute bottom-0 w-full h-20 bg-white border-t border-gray-200 flex justify-around items-center px-1 pb-4 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center p-2 w-1/5 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Home className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">首页</span>
          </button>
          
          <button onClick={() => setActiveTab('welfare')} className={`flex flex-col items-center p-2 w-1/5 ${activeTab === 'welfare' ? 'text-blue-600' : 'text-gray-400'}`}>
            <Gift className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">福利库</span>
          </button>

          {/* 核心操作：AI 找福利 (悬浮式 C位 按钮) */}
          <button onClick={handleScanClick} className="flex flex-col items-center relative w-1/5 -mt-6">
            <div className={`text-white p-3.5 rounded-full shadow-lg shadow-blue-200 transform transition active:scale-90 flex items-center justify-center ${isScanning ? 'bg-indigo-500' : 'bg-gradient-to-tr from-blue-600 to-indigo-600'}`}>
              {isScanning ? <ScanSearch className="w-7 h-7 animate-pulse" /> : <Camera className="w-7 h-7" />}
            </div>
            <span className="text-[10px] font-bold text-gray-700 mt-1">AI 找福利</span>
          </button>

          <button onClick={() => setActiveTab('tasks')} className={`flex flex-col items-center p-2 w-1/5 ${activeTab === 'tasks' ? 'text-blue-600' : 'text-gray-400'}`}>
            <CalendarCheck className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">报销管家</span>
          </button>

          <button onClick={() => setActiveTab('b2b')} className={`flex flex-col items-center p-2 w-1/5 ${activeTab === 'b2b' ? 'text-blue-600' : 'text-gray-400'}`}>
            <BarChart3 className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">看 板</span>
          </button>
        </div>
      </div>
    </div>
  );
}