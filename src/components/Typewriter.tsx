import { useEffect, useState } from 'react';

type Props = {
  text: string;
  speed?: number;
};

const Typewriter = ({ text, speed = 12 }: Props) => {
  const [shown, setShown] = useState('');

  useEffect(() => {
    let i = 0;
    setShown('');
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return <pre className="typewriter">{shown}</pre>;
};

export default Typewriter;
