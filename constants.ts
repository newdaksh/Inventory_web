import { Product, SalesData, ActivityLog, TopSellingProduct } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Amul Gold Milk',
    sku: 'DAIRY-MLK-001',
    price: 64,
    costPrice: 58,
    stock: 150,
    reorderPoint: 20,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRY46mixhYJQboX9qRO9si5b1pCqFwdKB0_ifQtSgwZyABsH79XRCkas7kvyUO2e-VuAjFM6n8nHpUtE00nsvtt7Kimx4dbQFxICLTl5kC4FfjJ1RiMArHFLaneV5nKdDBDjlz0h-4Cxts-J5nz7AhZv01_3GbYMdEqaIsuo8UJFGX7uj2743fZdwNdHOKWuSlWrRuO6oMHjMSSP4ddmCey4xuflZDXwtEgNeW0cBldQV-YMZnDm2FMKzJznY19Pcv0jg74oVgkpU',
    unit: '1L'
  },
  {
    id: '2',
    name: 'Parle-G Biscuits',
    sku: 'SNACK-BIS-002',
    price: 10,
    costPrice: 8,
    stock: 98,
    reorderPoint: 50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBwCESTVjPKp9D-a175zUFa-NZnhbqCtwwuZKfxkdO1n6bB24tjczvWQeUND4wcIRs83oZnp15nEaRqhp0RTuE7Rel2io6OwH1AgipilYNcL_YXx2eZl80UYdqOxvWPe5tIEDzHoaJoE_qu3s8xoR55BlJ-_OzsIO56ZNEW0ko1KhDYk9ytK777RwMHSYZX8yzKAplrq6igzCrn-3_rAVJIv54XuWh1ig_iAzSERiyfy6JeyqYE8mNqw-ip82Q7bPo1LhwVFyTRsw',
    unit: 'Pack'
  },
  {
    id: '3',
    name: 'Lays Classic',
    sku: 'SNACK-CHP-003',
    price: 20,
    costPrice: 15,
    stock: 72,
    reorderPoint: 30,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3FS6WWVA8NUdYSghRHu2zL-q5L58sq_-TI8M6wkLYU_p0qSPh3geutiVybuhja5wS4mt-vCmjcUhMdAJXJqLXkDmWwMyqD9qYGutGX_Vfkxa8zW9lYyfaOcDOulhvqWJLvn_bK_zHEGPj-Q796-mgPMquaruH5WcKgTfJtutL5BpXG8r5OPlzs1NbA34P97virI5JsHwduvZXrNU0q_bx3feu8rHmbJMNaN-qyqjboATTuZVcrsTD42j4iiT8SUUhmyheQJKSFns',
    unit: 'Pack'
  },
  {
    id: '4',
    name: 'Onion',
    sku: 'VEG-ONN-004',
    price: 45,
    costPrice: 30,
    stock: 45,
    reorderPoint: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUXOhddgz1_oy8wotbCDQ_OVa7WUaQeMU-TTKnkql-sQToXymPvNRmaprFw6w27XFmVg55eSm0QDdI5kmfm8xut4Omjwg3QICS14xLQ39CFV0LdMUINmMyfOghXoIE-Gzp5dB9R162dmbZwuC7LKYdw8tb_-TI8uxNhCu5EjSeI_iqtN5AEgx7-olpwPcEdSBHEWkkzmPjDu_2E4qOhg8ruiR1CpPqTr7Ke6dZZTVm-ysWKDJ7Qh3okVIs0e1FbwJQbyRf_7Uv_eU',
    unit: '1kg'
  },
  {
    id: '5',
    name: 'Basmati Rice',
    sku: 'GRN-RCE-005',
    price: 450,
    costPrice: 380,
    stock: 5,
    reorderPoint: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtELWz3bL5LxGW-jwXOlTO_eLG8aEBdXQiuypYFMdR1fAaQI6teRu7dzDnRMaUNMkgTshblHpK55AmLJKViBzDrxYT3-pmvBC96VCV7K3xCRrjNA91DgQAi01ssQSuea28dgKvQ5T3aGherzKQ1yOudGT_ZUFYDxjOrKs3hOH0Ji4HSPZoUFEqwuQOudly9xHW8wlH88wGSaLFenhM4BSVy8LnTQEdTtCZAwKnpHh6LaBrFJjQqc8eINzrxHWKoLMeb4SrDPxAJQo',
    unit: '5kg'
  },
  {
    id: '6',
    name: 'Aashirvaad Atta',
    sku: 'GRN-WHT-006',
    price: 420,
    costPrice: 350,
    stock: 2,
    reorderPoint: 10,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlQPtcsET6gEakCLLlJJGl2lW8PJ_nJq1nbT3FFW-gum_HgB11J5R_FGGwA6CWiBEP4ECjeVHqfqoyX3-AzhTd-iip8AV0LVK-gHPFyHDKjMKG2NtZ_Wt_6N6mch3Oq3g1rlB-vUOnY-aBTAmc16jGJYFgFqMWAhCDU_06uhe40J1hLFn-XuN_o-n1M-KFFPemJvzXG1V7aLdZPKJDKy6FpMWlPKFXAze1YWkEfY1GQ7Jpkt0yq9g5HzPN1z15Qo0ssqIF98wyRmg',
    unit: '10kg'
  },
    {
    id: '7',
    name: 'Coca-Cola',
    sku: 'BEV-COKE-007',
    price: 40,
    costPrice: 32,
    stock: 120,
    reorderPoint: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD__6V4MsNpo1uhfLZ3cPb_RtoH7FFaAqAMvA5X0bA60RMAgOIwz9x9xL4s64-MtyCwL_7DFw5IN1_i6E_z0GzWEKpFJ0T8p2Y-10c400Md8HAE_BHLNy20lqgGVrYY7M6Nr9xXe65vwHnok1YDZaEZyVaX0qPOK-qPG_xaLzuBM9SJ59Kk8FLLXsPruZxb3Ll8fGFfXJYUPsMZLyWUZdsz6Kb3Rtz023xuDNYt4g5CnrTh4V0jXsbeTGAhS3rgFisZ5jUFfjjtqJs',
    unit: '500ml'
  },
  {
    id: '8',
    name: 'Dairy Milk',
    sku: 'CHO-CDM-008',
    price: 10,
    costPrice: 8,
    stock: 200,
    reorderPoint: 50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbOQkjiSSrC5YQMFuM0zYc2MUlNCcd66JsYVpPMzr3iw_IIqwUNOt81y28XPFvOm1rnHe0qFuDSGiHRlQJojFNxUZyzkDYw9ZvwcqOEPrsuRXa8Z2kBcxIkcRtzpGPwbLyVo6ZQZnj8ZFv24HGEP5sKXGielp511vQ45H5bIoLqfzzdWZw7eEFZs6uSGGzdYGHBw3WRllyap6Ppch_o0mJCqERzqM5vIBrHjEAmtqI7fXE_J7PIcapOU0P8uI1je7MdjJCeUGWRgk',
    unit: 'Bar'
  },
  {
    id: '9',
    name: 'Good Day',
    sku: 'BIS-GD-009',
    price: 35,
    costPrice: 28,
    stock: 60,
    reorderPoint: 20,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFc7qZOKGkK3JlVFL7BZPvo_LfrZAjaeTBpXbMtYF8F7XJGTe28bbGiWTPOiPJxgGQqJ_SYCN82MeULdU8gOzT3j5SlcOM56rt8FWdn-v0M05OlsHYux6fgGi6q6MQdCHwhwbQi_mdKywRd2ZxW5UwYE-VN5WQKu6QAZmXN4xd8cOiNjENhlKTqNhAaRrVg8kRssrb0YLOqjcPdWa6htutkSbq1qWbe1WUcekRPSzJ3O39tloheeiy_Ae3HkobWSkDhuGnkUFUbzE',
    unit: 'Pack'
  },
  {
    id: '10',
    name: 'Kurkure',
    sku: 'SNK-KK-010',
    price: 10,
    costPrice: 8,
    stock: 100,
    reorderPoint: 30,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQFSgXO7QVAyTvV9YXlIbyYmHEDq8ReVVPLXB9uAvt7OAa4gDKy-UBX5uiuHZwIfsVpyEpa3rTpHfNzHPZIRM_7bsOzczGKz2maHmw6GIni8FAAygTrQel-PVDOvU-MTrlMj9YE673AP85u9nAmvIgIKEjjMpA2-g9FgXL0kol6EnKFaTX1WIc5SU-iQuVJKY0VYsS4-g_J0LETN9BDbvG6f-4HU_y8-hYq-qUw5eLKlEZ1k4WGwZOlXsCxAoB0upKNz3-TaxrbZY',
    unit: 'Pack'
  },
    {
    id: '11',
    name: 'Tata Salt',
    sku: 'GRN-SLT-011',
    price: 28,
    costPrice: 22,
    stock: 85,
    reorderPoint: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlQPtcsET6gEakCLLlJJGl2lW8PJ_nJq1nbT3FFW-gum_HgB11J5R_FGGwA6CWiBEP4ECjeVHqfqoyX3-AzhTd-iip8AV0LVK-gHPFyHDKjMKG2NtZ_Wt_6N6mch3Oq3g1rlB-vUOnY-aBTAmc16jGJYFgFqMWAhCDU_06uhe40J1hLFn-XuN_o-n1M-KFFPemJvzXG1V7aLdZPKJDKy6FpMWlPKFXAze1YWkEfY1GQ7Jpkt0yq9g5HzPN1z15Qo0ssqIF98wyRmg',
    unit: '1kg'
  }

];

export const WEEKLY_SALES: SalesData[] = [
  { day: 'Mon', sales: 6500 },
  { day: 'Tue', sales: 8200 },
  { day: 'Wed', sales: 4100 },
  { day: 'Thu', sales: 5900 },
  { day: 'Fri', sales: 7400 },
  { day: 'Sat', sales: 12500 },
  { day: 'Sun', sales: 6100 },
];

export const RECENT_ACTIVITY: ActivityLog[] = [
  { id: '1', type: 'sale', title: 'New Sale - #5821', time: '2 minutes ago', value: '₹350' },
  { id: '2', type: 'customer', title: 'New Customer Added', time: '15 minutes ago' },
  { id: '3', type: 'stock', title: 'Stock updated for Rice', time: '1 hour ago' },
];

export const USER_AVATAR = "https://lh3.googleusercontent.com/aida-public/AB6AXuAl2MwCs70kba7XD1MkYt9vwiHk0_tWLuINRf6VUUfTPI9Ucpo2EPkbfDOkNCml2vGGvMNQbzHdRsZp5tZa4yKM-UXa-jqr25GFZEKOryzSJ0llq65bF-YeCAj8ABeEmlLNMdR8gBOUOKe6wLqzgsPy9ZRgErNrA3AYXxBVpeIYDWrdw58lSQG1w3U_V4kB3VLfYfrCMV_69IgMI3is_qDmbdqLZqae_lYVhFWbh_tOAiZ95xXgYTF0v5FD7pIPiW-JGtIURvX3MsY";
export const SHOP_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ929w8NBfbkfxFGYMIfpLT21HjIYg0cr9bmQVosdSsfF-eCKfY1sMnP_ojWyOr16IqkfX-uPkrjWDmgAsaRwPI8HtNYOktigSHaRNOCFp2F2j9P_5w4TCVBLuqvaGDTHOL3PQpArrruAY0Sg9mMX1MUFbvvqdIbXzfCs9K9WWhNub_Zqw4Bxl8YlmWydfqHcyV9iLCUz65K0w1AvvmyeYg4naR77cmsUlHxRUloLq_Rp626xvrKm4pKuZ6NI-7NyfOMS0LApAnhc";