import { Pet, Rescuer } from './types';

export const PETS: Pet[] = [
  {
    id: '1',
    name: '库珀',
    breed: '金毛',
    age: '2岁',
    gender: 'male',
    location: '上海市, 静安区',
    distance: '1.2 公里',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFaqapigCzELC_wrUr82XVnz338ffDTwcts08SID0cIdrTjXKxUzKJajwfztn1L0DcAxBcKDKI7eMDGiVU4xc9bE3Vn1UQmDvLmmz60mU-mpVYu-CgW31muG-KB4kMHZE8KM1vEJQlI1LWrxdkz0ggmLmJlheArAUbb0Mg1ABZimKLwOdmzVcLA5lWs88gMdrojZiGWKQY0MqaXVYtB48qQP4vKjMpGrOybROyzLo3-7gooRiAp_tssYq6mJClc-WEhUF3TC2Ogxg',
    status: 'waiting',
    weight: '30 kg',
    vaccinated: true,
    description: '库珀是一个充满活力的快乐天使，正在寻找他永远的家。他是典型的金毛寻回犬——忠诚、精力充沛，而且对遇到的每一个人都非常友好。',
    personality: '他喜欢晨间漫步，喜欢在公园里玩接球游戏，与其他狗狗相处得非常好。库珀已经接受过良好的居家训练，并听得懂基础指令。',
    health: '目前身体状况良好，已完成年度体检与狂犬疫苗接种。建议领养者家里能有一个小院子让他自由奔跑。'
  },
  {
    id: '2',
    name: '巴斯特',
    breed: '斗牛犬',
    age: '3岁',
    gender: 'male',
    location: '上海市, 徐汇区',
    distance: '2.0 公里',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTRQ26XClMf5POi8GLoQlHZAHcaGsFBWnrbA4xwZ6KypkZCDJEaiEYj4JNav_Vk6gQdhQHqeCC0E7G7o3vREb8n7OfSoLv2No6gZs8teJHm-ztz1sLL909gEjD5iw_644MJpEl-mM4iIFZnNE8tdeofjwJj3hbjyNOi9IsJRfOxuwrg8mlyUyvLGYPm_dwtHmX3vRV-Iek_MombA8mVdwyl0DmQfZD6i09DlY6MvaC8D_D1yvOAU3GqSqgNw5BXie1fBHqWrlZkzU',
    status: 'new'
  },
  {
    id: '3',
    name: '摩卡',
    breed: '波斯猫',
    age: '1岁',
    gender: 'female',
    location: '上海市, 黄浦区',
    distance: '0.8 公里',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAatc3Kb8ODIkTvk2T_AL1FxQGPIbycprg_6HgkCSfEEiTfEPT1xqgsARroBUMz4ogDLsvA8PO-kkTQtiWvwyEv6YEXWi62xDzyEMwilqUbbTEYODXQ-Du7QpdLHQ6OuosY02zYRKg63LGaRzQJY3oLX4NvsfJe3YPvIQG0jhfvKUVk0VwIPjycBsMqmaNKf_cRWBhcAzVN-mR1aHIBxdbGbs7NvEuoSojyrdiEjJFZSabXkL9tlikjaLhGNZI4F9EhCTvuB3xcbm8',
    status: 'new'
  },
  {
    id: '4',
    name: '奥利弗',
    breed: '短毛猫',
    age: '4个月',
    gender: 'male',
    location: '上海市, 普陀区',
    distance: '2.5 公里',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC35fNr6c_knp2YkHuLL6EGrv_mGPsrQSk9eR5FenBNrn3HRo8EgAohk6Va01Me0bfGqfSmGF2461vDTNfSmZ3mJ-4E_UpFeTwoRKj1WM6kL0rLL5Y6kDHjnORhgBJPDJlXB6fJPwftIiBgbHf4IusI2hPbXyaMETyd2jLwTrAbJIC_L0_qUFzCFRhsBtWn2pHBrTnL8pVoiYFKasUTOv7WP-BrPSpIa3cSzQdvRgiVeRnRxkfS0yCJ77Z-2ARkk5ZbbZ0BWkneE0k',
    status: 'new'
  },
  {
    id: '5',
    name: '邦尼',
    breed: '安哥拉兔',
    age: '2岁',
    gender: 'female',
    location: '上海市, 闵行区',
    distance: '4.1 公里',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF9f1NvxspCfklirMhqyUQ2KFh7OT1vzNB7hsvL6SiBi81pXBNx1XnD4b24fvWCV7pZc3bzrMubiVGKOQu8w_2Q1sDW870ct3y_xnblJQLYSDbc0FVFNoope4N7uerpfi9FmGZ4VvqodYYEwyivwSoR5uKIaEI3LgfnaWx0jaEAooiAXEmMOiBHvoHP7Qjxl_WLZliN5hGzLKLZAPfPVRFJdsGDxiXmYdm4EoCyv8ZvTwKjzg-j5CAffpoPmkcYFPfIrv0H6z1rJg',
    status: 'new'
  }
];

export const RESCUER: Rescuer = {
  name: 'Sarah Jenkins',
  role: '救助站负责人',
  distance: '3km',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAefujRLyUb1KeHYoyJEr0WVuXt1edyJlb9k1OSSHOxG3hDUL0RX7FS56Tu9PWFOY5hRkaxsVX3lITE1_Qw3e6OTfRz8tzaj2A2Jv2PDFxcmsljOqWDn2z1JfgakQ46RJ5SrigmbcD3D83iQCEk3GTAiaLhqBVMB-ErT6CXwh8w8_iJaKiJT-yzaGdmdqWUyB7Fx6VvC931Y33ukM1Y628dGhArr7pI1K7DpBkwHgl3ILS9mueMLwFC6TARYyXWR6lozINPyxna9v0'
};
