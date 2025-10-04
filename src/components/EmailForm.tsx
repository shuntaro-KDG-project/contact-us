import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const EmailForm = () => {
  const [fields, setFields] = useState({ //ユーザーが入力した値をまとめる
    first_name: '',
    last_name: '',
    user_email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { //formが変更された時inputかtextareaのどちらか
    setFields({ ...fields, [e.target.name]: e.target.value });  //fieldsで情報を残しつつ変わったところだけ新しい値にする
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); //送信したときリロードを防ぐ

    emailjs.send(
      'service_osvrmpr',   
      'template_bqmh6il',   
      fields,               //useStateのstateオブジェクトをemailjsに直接渡す
      '-dCjNoAdnqTGtPbfV'  
    ).then(
      () => {
        alert('送信に成功しました！');
        setFields({ first_name: '', last_name: '', user_email: '', message: '' });  
      },
      (err) => {
        alert('送信に失敗しました:' + err.text);
      }
    );
  };

  return (
    <form onSubmit={sendEmail} className="flex flex-col gap-[40px] font-roboto font-normal max-w-[664px] ml-14 mr-14 mt-[105px]">
      <div className="flex flex-row gap-[44px]">
        <div className="relative w-[310px]"> 
          <input
            className="w-full pl-4 pb-4 text-sm border-b border-[#88CDC6] outline-none focus:border-[#BFDEDA]"
            type="text"
            name="first_name"
            value={fields.first_name}  //stateと対応
            onChange={handleChange}
            placeholder="First name"
            required  //空のまま送信するとエラーに
          />
        </div>
        <div className="relative w-[310px]">
          <input
            className="w-full pl-4 pb-4 text-sm border-b border-[#88CDC6] outline-none focus:border-[#BFDEDA]"
            type="text"
            name="last_name"
            value={fields.last_name}
            onChange={handleChange}
            placeholder="Last name"
            required
          />
        </div>
      </div>
      <div className="relative">
        <input
          className="w-full pl-4 pb-4 text-sm border-b border-[#88CDC6] outline-none focus:border-[#BFDEDA]"
          type="email"
          name="user_email"
          value={fields.user_email}
          onChange={handleChange}
          placeholder="e-mail"
          required
        />
      </div>
      <div className="relative">
        <textarea
          className="w-full pl-4  text-sm border-b border-[#88CDC6] outline-none focus:border-[#BFDEDA]"
          name="message"
          value={fields.message}
          onChange={handleChange}
          placeholder="Please write your message"
          required
        />
      </div>
      <button type="submit" className="w-full h-[57px] border-[0.8px] border-white rounded-[29px] text-white text-sm font-roboto cursor-pointer mt-[20px] hover:bg-white/10">Submit</button>
    </form>
  );
};

export default EmailForm;