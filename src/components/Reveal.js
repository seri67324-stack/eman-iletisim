'use client';

import useInView from './useInView';

// İçeriği kaydırınca yumuşakça belirginleştirir. delay: ms
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...rest }) {
  const [ref, seen] = useInView(0.12);
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
