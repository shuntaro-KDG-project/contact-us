import ContactForm from './components/EmailForm';
import SocialLinks from './components/SocialLinks';

function App() {
  return (
    <div className="relative">
      <div className="font-roboto font-normal text-sm text-[#9B9A9A] pt-[161px] pl-14">
        [&nbsp;contact&nbsp;]&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Say hi!
      </div>
      <h1 className="font-poppins font-semibold text-[84px] leading-none pt-[33px] pl-14">
        Get in touch 
        <p>with us</p>
      </h1>
      <div className="hidden xl:block absolute font-poppins font-medium text-base text-[#9B9A9A] pl-[950px] pr-[56px] pt-[103px]">
        I get it. Trusting someone with your website project isn't easy
        it's a big decision.That's why everything starts with a discovery
        call to see if we're a good fit to work together. If it feels right, wer 
        move forward with clarity and confidence. If not, I'll still make
        sure you leave with helpful direction. I only take on projects 
        where I know I can make a real impact and bring measurable
        value to your business.
      </div>
      <div className="absolute z-[-1] left-[-320px] top-[40px] w-[1400px] h-[608px] origin-bottom -rotate-[130deg] bg-[linear-gradient(rgba(0,0,0,0.36),rgba(0,0,0,0.15)),linear-gradient(#EDECFF_30%,#6C68DB_72%,#322BDC_100%)] blur-[120px] overflow-hidden"></div>
      <ContactForm />
      <div className="hidden xl:block">
        <SocialLinks />
      </div>
    </div>
  )
}

export default App