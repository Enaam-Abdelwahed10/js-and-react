import { Plus } from 'lucide-react';
import React, { useState, useEffect } from 'react'

const translations = {
    en: {
        title: "Contact Us",
        name: "Name",
        email: "Email",
        phone: "Phone",
        namePh: "Your Name..",
        emailPh: "Your Email..",
        phonePh: "Your number..",
        add: "Add",
        switchBtn: "Ar",
    },
    ar: {
        title: "تواصل معنا",
        name: "الاسم",
        email: "الإيميل",
        phone: "رقم الهاتف",
        namePh: "اكتب اسمك..",
        emailPh: "اكتب إيميلك..",
        phonePh: "اكتب رقمك..",
        add: "إضافة",
        switchBtn: "En",
    },
};

const Contact = () => {
    const [lang, setLang] = useState(() => {
        return localStorage.getItem("lang") || "en";
    });
    const t = translations[lang];
    useEffect(() => {
        localStorage.setItem("lang", lang);
    }, [lang]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const [rows, setRows] = useState([]);

    const handleChange = (e) => {
        let { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handelSubmit = (e) => {
        e.preventDefault();
        setRows([...rows, formData]);
        setFormData({
            name: "",
            email: "",
            phone: "",
        });
    }

    const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

    return (
        <div dir={lang === "ar" ? "rtl" : "ltr"} className="grid gap-2 p-7">

            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">{t.title}</h1>
                <button
                    type="button"
                    onClick={toggleLang}
                    className="border border-teal-600 text-teal-600 px-6 py-2 rounded cursor-pointer hover:bg-teal-50"
                >
                    {t.switchBtn}
                </button>
            </div>

            <form onSubmit={handelSubmit}>
                <div>
                    <label htmlFor="name">{t.name}</label>
                    <input value={formData.name} onChange={handleChange} className="block w-full border border-gray-400 px-3 py-2 mt-1 outline-none focus:border-gray-700 rounded" type="text" id="name" name="name" placeholder={t.namePh} />
                </div>
                <div>
                    <label htmlFor="email">{t.email}</label>
                    <input value={formData.email} onChange={handleChange} className="block w-full border border-gray-400 px-3 py-2 mt-1 outline-none focus:border-gray-700 rounded" type="text" id="email" name="email" placeholder={t.emailPh} />
                </div>
                <div>
                    <label htmlFor="phone">{t.phone}</label>
                    <input value={formData.phone} onChange={handleChange} className="block w-full border border-gray-400 px-3 py-2 mt-1 outline-none focus:border-gray-700 rounded" type="text" id="phone" name="phone" placeholder={t.phonePh} />
                </div>
                <div>
                    <button type="submit" className="bg-teal-600 text-white px-10 py-2 rounded cursor-pointer hover:bg-teal-700 flex items-center gap-2 mt-3">
                        <Plus /> {t.add}
                    </button>
                </div>
            </form>

            {rows.length > 0 && (
                <table className="w-full mt-6 border-collapse">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-2 text-start">{t.name}</th>
                            <th className="border p-2 text-start">{t.email}</th>
                            <th className="border p-2 text-start">{t.phone}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => (
                            <tr key={index}>
                                <td className="border p-2">{row.name}</td>
                                <td className="border p-2">{row.email}</td>
                                <td className="border p-2">{row.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default Contact