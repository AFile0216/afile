
import React, { useState, useMemo } from 'react';

interface MechaImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

const MechaImage: React.FC<MechaImageProps> = ({ src, alt, className = "", containerClassName = "" }) => {
  const [status, setStatus] = useState<'loading' | 'error' | 'loaded'>('loading');

  // 增加缓存刷新参数，确保新资源能立即显示
  const finalSrc = useMemo(() => {
    if (!src) return '';
    // 如果是外部图床，添加时间戳避免缓存旧图
    const separator = src.includes('?') ? '&' : '?';
    return `${src}${separator}v=2.0`;
  }, [src]);

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${containerClassName}`}>
      {/* 加载中或错误状态 */}
      {(status === 'loading' || status === 'error') && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 border border-slate-800">
          <div className="w-12 h-12 border-2 border-cyan-500/10 border-t-cyan-500 rounded-full animate-spin mb-2" />
          <div className="font-orbitron text-[10px] text-cyan-500/50 tracking-widest animate-pulse uppercase">
            {status === 'loading' ? 'Syncing_Data...' : 'Signal_Interrupted'}
          </div>
          {status === 'error' && (
            <div className="mt-2 text-center">
              <div className="text-xs font-bold text-slate-500 uppercase font-orbitron">{alt}</div>
              <div className="text-[8px] text-rose-500 mt-1 font-orbitron tracking-tighter">DATA_CORRUPTION_0x404</div>
            </div>
          )}
        </div>
      )}

      {/* 实际图像 */}
      <img
        src={finalSrc}
        alt={alt}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`
          transition-all duration-700 ease-out pointer-events-none select-none
          ${status === 'loaded' ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}
          ${className}
        `}
        style={{
          // 为高清立绘增加发光阴影，增强在暗色背景下的轮廓感
          filter: status === 'loaded' ? 'drop-shadow(0 0 15px rgba(34,211,238,0.15))' : 'none'
        }}
      />

      {/* 科技装饰层 */}
      {status === 'loaded' && (
        <>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-black/40" />
            <div className="absolute inset-0 pointer-events-none border border-white/5" />
        </>
      )}
    </div>
  );
};

export default MechaImage;
