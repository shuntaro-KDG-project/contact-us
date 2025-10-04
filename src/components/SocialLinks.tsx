import  { useState } from 'react';
import linkIcon from '../assets/linkIcon.svg';
import copyIcon from '../assets/copy.svg';

const EMAIL = 'shuntaro.hata0731@gmail.com';

const SocialLinks = () => {
  const [copied, setCopied] = useState(false);  //初期値はfalse
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true); //コピー成功時true
      setTimeout(() => setCopied(false), 1200); //1200セコンド後にfalseに戻す
    } catch (e) {
      setCopied(false); 
    }
  };

  return (
    <div className="absolute top-[260px] right-[56px] flex flex-row items-center">
      <a href="https://x.com/elonmusk" target="_blank" className="flex items-center text-white font-poppins text-base font-semibold relative pr-12 hover:text-[#9B9A9A]"> 
        Twitter
        <img src={linkIcon}className="ml-2" />
      </a>
      <a href="https://www.linkedin.com/products/linkedin-sales-navigator/" target="_blank" className="flex items-center text-white font-poppins text-base font-semibold relative pr-12 hover:text-[#9B9A9A]">
        LinkedIn
        <img src={linkIcon}className="ml-2" />
      </a>
      <div className="flex items-center bg-gray-300 rounded-4xl py-[14px] pr-7 pl-5 font-roboto text-black text-sm font-normal">
        <button onClick={handleCopy} type="button">
          <span>
            <img src={copyIcon} className="mr-2" />
          </span>
        </button>
        {EMAIL}
        {copied && <span className="pl-3 font-roboto font-normal text-3 text-blue-500">Copied!</span>}  
        {/* //copiedがtrueの時だけ要素を表示 */}
      </div>
    </div>
  );
};

export default SocialLinks; 