/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Heart, 
  Home, 
  Compass, 
  MessageCircle, 
  User, 
  ChevronLeft, 
  Share2, 
  Calendar, 
  UserRound, 
  Weight, 
  ShieldCheck,
  Send,
  Video,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HomeIcon,
  PawPrint
} from 'lucide-react';
import { PETS, RESCUER } from './constants';
import { Pet, Screen } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const navigateToDetail = (pet: Pet) => {
    setSelectedPet(pet);
    setCurrentScreen('detail');
  };

  const navigateToProgress = () => {
    setCurrentScreen('progress');
  };

  const navigateBack = () => {
    if (currentScreen === 'detail') setCurrentScreen('home');
    else if (currentScreen === 'progress') setCurrentScreen('detail');
  };

  return (
    <div className="relative flex min-h-screen w-full max-w-[480px] mx-auto flex-col bg-cream overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <HomeScreen key="home" onPetClick={navigateToDetail} />
        )}
        {currentScreen === 'detail' && selectedPet && (
          <DetailScreen 
            key="detail" 
            pet={selectedPet} 
            onBack={navigateBack} 
            onAdopt={navigateToProgress} 
          />
        )}
        {currentScreen === 'progress' && selectedPet && (
          <ProgressScreen 
            key="progress" 
            pet={selectedPet} 
            onBack={navigateBack} 
          />
        )}
      </AnimatePresence>

      {/* Bottom Navigation - Only show on Home */}
      {currentScreen === 'home' && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/80 backdrop-blur-xl border-t border-beige-light px-8 py-5 pb-8 z-50 rounded-t-[40px] shadow-[0_-8px_30px_rgb(0,0,0,0.02)]">
          <div className="flex justify-between items-center">
            <button className="text-sage-muted"><Home size={24} fill="currentColor" /></button>
            <button className="text-text-muted/40"><Compass size={24} /></button>
            <button className="text-text-muted/40"><Heart size={24} /></button>
            <button className="text-text-muted/40"><MessageCircle size={24} /></button>
            <button className="text-text-muted/40"><User size={24} /></button>
          </div>
        </nav>
      )}
    </div>
  );
}

function HomeScreen({ onPetClick }: { onPetClick: (pet: Pet) => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-32"
    >
      <header className="flex items-center px-7 pt-10 pb-4 justify-between">
        <div className="flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.25em] text-sage-muted font-medium mb-1">欢迎回来</p>
          <h2 className="font-artistic text-3xl font-medium leading-none text-text-main">发现你的新伙伴</h2>
        </div>
        <div className="relative">
          <div className="size-12 rounded-full border border-beige-dark p-1">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmS_xrCgHdjlMRxHAbhTaRIdGdLH6udwQoZZulwKM9PczYE-FeMaGLf-i-FwZz2BTlhNIt0GRNYBCnWH2_Nkudzvu1az7NegaJJt7PBWQAdLxXriHs7VCnFPeiRs7Aaq9DiunFzO9fELPqtE0GHWy0TMsFAgNtVJf71NeSejif9vQjgn_zz6nAY7qQiCB8lYZYUMoAs95TLc9Gv-jLxlX4O4roJWZJ_Mw8ipccq_qqz5uw0z4Tg6B-bLQtHRtGHhJiuSa5BUBFxls" 
              className="rounded-full w-full h-full object-cover"
              alt="User"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      <div className="px-7 py-4">
        <div className="flex items-center gap-2 mb-6 text-sage-muted">
          <MapPin size={18} />
          <span className="text-[12px] font-medium tracking-widest">上海市, 静安区</span>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-1 items-center rounded-2xl bg-white border border-beige-light px-5 h-12 shadow-sm">
            <Search size={20} className="text-text-muted mr-3" />
            <input 
              className="w-full border-none bg-transparent focus:outline-none p-0 text-sm placeholder:text-text-muted/60 font-light" 
              placeholder="搜索心仪的小伙伴..." 
              type="text"
            />
          </div>
          <button className="flex items-center justify-center rounded-2xl bg-sage-muted text-white w-12 h-12 shadow-md">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <section className="mt-8">
        <div className="flex items-end justify-between px-7 mb-5">
          <h3 className="font-artistic text-2xl text-text-main">精选推荐</h3>
          <button className="text-[11px] font-medium tracking-wider text-sage-muted border-b border-sage-muted/30 pb-0.5">查看全部</button>
        </div>
        <div className="flex gap-5 overflow-x-auto px-7 pb-6 no-scrollbar">
          {PETS.filter(p => p.status === 'waiting').map(pet => (
            <div 
              key={pet.id}
              onClick={() => onPetClick(pet)}
              className="min-w-[310px] bg-white rounded-[32px] p-3.5 flex gap-4 border border-beige-light shadow-sm cursor-pointer"
            >
              <img src={pet.image} className="w-28 h-28 rounded-2xl object-cover shrink-0" alt={pet.name} referrerPolicy="no-referrer" />
              <div className="flex flex-col justify-center py-1">
                <span className="text-[9px] font-medium tracking-[0.15em] text-sage-muted mb-2">等候领养中</span>
                <h4 className="font-artistic text-xl font-medium mb-1">姓名: {pet.name}</h4>
                <p className="text-xs text-text-muted font-light mb-3">品种: {pet.breed} • {pet.age}</p>
                <button className="text-[10px] tracking-widest font-medium text-sage-muted bg-sage-light/30 px-4 py-1.5 rounded-full self-start">了解详情</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <div className="flex gap-7 overflow-x-auto px-7 py-4 no-scrollbar">
          {[
            { label: '狗狗', icon: <PawPrint size={24} />, active: true },
            { label: '猫猫', icon: <PawPrint size={24} />, active: false },
            { label: '小动物', icon: <PawPrint size={24} />, active: false },
            { label: '更多', icon: <SlidersHorizontal size={24} />, active: false },
          ].map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${cat.active ? 'bg-sage-muted text-white' : 'bg-white border border-beige-light text-sage-muted shadow-sm'}`}>
                {cat.icon}
              </div>
              <p className={`text-[11px] font-medium tracking-widest ${cat.active ? 'text-text-main' : 'text-text-muted'}`}>{cat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 px-7">
        <div className="flex items-end justify-between mb-6">
          <h3 className="font-artistic text-2xl text-text-main">附近的新连接</h3>
          <button className="text-[11px] font-medium tracking-widest text-text-muted">查看附近</button>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {PETS.filter(p => p.status === 'new').map(pet => (
            <div key={pet.id} className="flex flex-col bg-transparent group cursor-pointer" onClick={() => onPetClick(pet)}>
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-3 shadow-sm border border-beige-light">
                <img src={pet.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={pet.name} referrerPolicy="no-referrer" />
                <button className="absolute top-3 right-3 size-9 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                  <Heart size={18} />
                </button>
              </div>
              <div className="px-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-artistic text-lg font-medium">姓名: {pet.name}</h4>
                  <span className="text-[10px] text-sage-muted font-medium">{pet.gender === 'male' ? '公' : '母'}</span>
                </div>
                <p className="text-[11px] text-text-muted font-light">{pet.breed} • 年龄: {pet.age}</p>
                <div className="mt-2 flex items-center gap-1.5 text-sage-muted">
                  <Send size={14} className="rotate-45" />
                  <span className="text-[9px] font-medium tracking-widest">距离 {pet.distance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function DetailScreen({ pet, onBack, onAdopt }: { pet: Pet, onBack: () => void, onAdopt: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="pb-32 bg-off-white"
    >
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-6 bg-cream/80 backdrop-blur-xl">
        <button onClick={onBack} className="flex size-10 items-center justify-start group">
          <ChevronLeft size={24} className="font-light transition-transform group-active:-translate-x-1" />
        </button>
        <span className="tracking-[0.3em] text-[11px] font-medium text-stone-400">宠物详情</span>
        <button className="flex size-10 items-center justify-end group">
          <Share2 size={22} className="font-light" />
        </button>
      </nav>

      <div className="px-6 mb-10">
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6 gap-5">
          <div className="snap-center w-[85vw] aspect-[4/5] shrink-0 rounded-[2.5rem] overflow-hidden shadow-2xl bg-stone-100">
            <img alt={pet.name} className="w-full h-full object-cover" src={pet.image} referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      <section className="px-8 mb-10">
        <div className="flex items-end justify-between mb-4">
          <div className="space-y-1">
            <p className="tracking-[0.1em] text-[11px] font-medium text-stone-400 mb-2 uppercase">Waiting for Home</p>
            <h1 className="font-artistic text-7xl font-light leading-none tracking-tight">{pet.name}</h1>
          </div>
          <button className="flex size-14 items-center justify-center rounded-full border border-stone-200 hover:bg-stone-50 transition-colors">
            <Heart size={26} className="font-light" />
          </button>
        </div>
        <div className="flex items-center gap-3 text-stone-500">
          <span className="text-base font-light font-artistic">{pet.breed}</span>
          <span className="size-1 rounded-full bg-stone-300"></span>
          <span className="text-[13px] tracking-wide font-light">{pet.location}</span>
        </div>
      </section>

      <section className="px-8 mb-12">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: '年龄', value: pet.age, icon: <Calendar size={20} /> },
            { label: '性别', value: pet.gender === 'male' ? '男孩' : '女孩', icon: <UserRound size={20} /> },
            { label: '体重', value: pet.weight || '未知', icon: <Weight size={20} /> },
            { label: '疫苗', value: pet.vaccinated ? '已接种' : '未接种', icon: <ShieldCheck size={20} /> },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center py-4 rounded-3xl bg-stone-light/40 border border-stone-100">
              <div className="text-stone-400 mb-2">{item.icon}</div>
              <span className="text-[10px] tracking-widest text-stone-400 mb-0.5">{item.label}</span>
              <span className="text-[13px] font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 space-y-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h3 className="font-artistic text-2xl font-normal tracking-wider">关于我</h3>
            <div className="h-[1px] flex-1 bg-stone-200"></div>
          </div>
          <div className="space-y-4">
            <p className="text-stone-600 leading-[1.8] font-light text-[15px]">
              {pet.description || '暂无描述'}
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h3 className="font-artistic text-2xl font-normal tracking-wider">性格特点</h3>
            <div className="h-[1px] flex-1 bg-stone-200"></div>
          </div>
          <p className="text-stone-600 leading-[1.8] font-light text-[15px]">
            {pet.personality || '暂无描述'}
          </p>
        </div>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h3 className="font-artistic text-2xl font-normal tracking-wider">健康状况</h3>
            <div className="h-[1px] flex-1 bg-stone-200"></div>
          </div>
          <p className="text-stone-600 leading-[1.8] font-light text-[15px]">
            {pet.health || '暂无描述'}
          </p>
        </div>

        <div className="pt-8 mt-12 border-t border-stone-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={RESCUER.avatar} className="size-14 rounded-full border border-white shadow-lg" alt={RESCUER.name} referrerPolicy="no-referrer" />
              <div>
                <p className="font-medium text-[15px]">{RESCUER.name}</p>
                <p className="text-[12px] text-stone-400 font-light">{RESCUER.role} · 距你 {RESCUER.distance}</p>
              </div>
            </div>
            <button className="text-[11px] tracking-widest font-medium border-b border-stone-900 pb-1">查看机构</button>
          </div>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-cream/90 backdrop-blur-2xl border-t border-stone-100/50 z-50">
        <div className="flex gap-4 max-w-md mx-auto">
          <button className="flex-[0.5] h-16 flex items-center justify-center gap-2 rounded-full border border-stone-200 group active:scale-95 transition-all">
            <MessageCircle size={22} className="font-light" />
            <span className="text-[13px] font-medium">咨询救助站</span>
          </button>
          <button 
            onClick={onAdopt}
            className="flex-1 bg-stone-900 text-white rounded-full font-medium tracking-[0.2em] text-[15px] shadow-2xl shadow-stone-400/30 active:scale-[0.98] transition-all"
          >
            立即领养
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProgressScreen({ pet, onBack }: { pet: Pet, onBack: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="pb-32 bg-slate-50"
    >
      <div className="sticky top-0 z-50 flex items-center bg-slate-50/80 backdrop-blur-md px-4 py-4 justify-between border-b border-slate-200/50">
        <button onClick={onBack} className="text-slate-900 flex size-10 items-center justify-center rounded-full hover:bg-slate-200/50 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold flex-1 text-center pr-10">领养申请及审核进度</h2>
      </div>

      <div className="p-6 bg-white mt-2 mx-4 rounded-xl shadow-sm border border-slate-100">
        <p className="text-slate-500 text-xs font-semibold mb-6 uppercase tracking-widest text-center">领养流程进度</p>
        <div className="flex items-center justify-between relative px-2">
          <div className="absolute top-4 left-0 w-full h-[2px] bg-slate-100 -z-0"></div>
          <div className="absolute top-4 left-0 h-[2px] bg-blue-500 w-1/3 -z-0"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <CheckCircle2 size={16} />
            </div>
            <span className="text-[11px] font-bold text-blue-500">已提交</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 border-4 border-white flex items-center justify-center text-white ring-2 ring-blue-500">
              <Search size={16} />
            </div>
            <span className="text-[11px] font-bold text-slate-900">审核中</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <Video size={16} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">视频面试</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <CheckCircle2 size={16} />
            </div>
            <span className="text-[11px] font-medium text-slate-400">已完成</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-slate-100">
          <img src={pet.image} className="w-24 h-24 rounded-lg object-cover shrink-0" alt={pet.name} referrerPolicy="no-referrer" />
          <div className="flex flex-col gap-1 justify-center">
            <div className="flex items-center gap-2">
              <h3 className="text-slate-900 text-lg font-bold">{pet.name}</h3>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-500 text-[10px] font-bold rounded-full">待审核</span>
            </div>
            <p className="text-slate-500 text-xs font-medium">{pet.breed} | {pet.age} | {pet.gender === 'male' ? '雄性' : '雌性'}</p>
            <p className="text-slate-400 text-[10px] font-normal mt-1">申请ID: AD20230812</p>
            <button className="mt-2 flex items-center gap-1 text-blue-500 text-xs font-bold">
              <span>查看宠物详情</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-3">
        <p className="text-slate-900 text-sm font-bold px-1 py-2">申请信息确认</p>
        
        <AccordionItem icon={<HomeIcon size={18} />} title="居住环境" status="已填写" />
        
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 overflow-hidden">
          <div className="flex items-center justify-between p-4 cursor-pointer border-b border-blue-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center">
                <PawPrint size={18} />
              </div>
              <span className="text-sm font-semibold text-slate-900">养宠经验</span>
            </div>
            <ChevronUp size={20} className="text-blue-500" />
          </div>
          <div className="p-4 space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] text-slate-500 font-bold uppercase">您是否有过养犬经验？</label>
              <div className="flex gap-3 mt-1">
                <button className="flex-1 py-2 px-3 rounded-lg bg-blue-500 text-white text-xs font-medium">经验丰富</button>
                <button className="flex-1 py-2 px-3 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-medium">新手小白</button>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] text-slate-500 font-bold uppercase">目前家中宠物情况</label>
              <textarea 
                className="w-full rounded-lg border-slate-200 bg-white/50 text-xs p-3 focus:ring-blue-500 focus:border-blue-500" 
                placeholder="例如：目前家中有一只3岁的暹罗猫..." 
                rows={2}
              ></textarea>
            </div>
          </div>
        </div>

        <AccordionItem icon={<UserRound size={18} />} title="家庭成员" status="未填写" />
        <AccordionItem icon={<ShieldCheck size={18} />} title="领养承诺书" status="待签署" />
      </div>

      <div className="fixed bottom-0 left-0 w-full p-6 bg-white/90 backdrop-blur-lg border-t border-slate-200/50 z-50">
        <div className="flex gap-4">
          <button className="flex-1 h-12 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 font-bold text-sm transition-all active:scale-95">
            取消申请
          </button>
          <button className="flex-[2] h-12 flex items-center justify-center rounded-xl bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all active:scale-95">
            更新申请信息
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function AccordionItem({ icon, title, status }: { icon: React.ReactNode, title: string, status: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
      <div className="flex items-center justify-between p-4 cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
            {icon}
          </div>
          <span className="text-sm font-semibold text-slate-800">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{status}</span>
          <ChevronDown size={18} className="text-slate-400" />
        </div>
      </div>
    </div>
  );
}
