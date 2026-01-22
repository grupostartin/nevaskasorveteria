import { MenuItem, Review } from './types';

export const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlY7VKzbCtBxxlBfMtkkFN7nXwzKMxqw7Vog8HUYEmi7E3RbWk69BvbL3jI3dKIIDb12fTLVpXnzYBmIrcjvpLtWrPQ_EvQiaCHoT5qqRIC6gdZqPcZGkbqw3BFeKLgeHrE-Vo8prZKOSLccoaUflL9qaml1338b9vNwzWNKej8uK1QIDj_QNafBUM5u6dB-UJbGXh9Q9XfjLO_upwLFbD7l1QvCCP4kLn35-h1p7P9L22d_0JAy6d2baMithB1iuN3JS2F7IGHHba",
  traditional: "https://lh3.googleusercontent.com/aida-public/AB6AXuCL5Rxpou8XjSzQp6bFfDEErw4iMpU99CTw99C6UEpChP_PH0k9dTW6QZK-9fZlS4h0N7iBiN35OWpORdWIUC4ZgY5svtb2IB3JQsXEuQDI8I9ZJc9gklT54f1LOgkIhLto5GmzS6h4ib5WakBBDP7ffDn8d1bwir78xCYM_CidEtikulPtiyt9qJ1gNFM7ltJRkNAfQtJs-PSOjIaAxuTnTlKbKEK01NXcNP5UQMIOtInO_gtTuYPT6hkmTpNCwDXs3pdW993HbIhy",
  boat: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmFzNnJ0Bx5wnjVmNLQDWHiAbLLKe4vRrgVRMGE1NlgH9xu18tKTZzwhAx8-byP84WTS54oDZkll7B7IyuF0bVhYOVdoPu4-F5_N27suTlBBxdKcvKI3qIBUGYdIGN0hC9SQ3Lj-6wdMRWZ2l68W3sT-Mu0cJwrMO33Dd0FEWsKWS9qIA_y60AkUBwVMZxM5HDg-CzVOkCKynEz1eSSucfvH4KjmTwUxtrW10QWI6Q86cXbAlKIMcukwau_gfy1tLJDo0cYuQab0kq",
  smoothie: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-4YOxp_bxbBMQS54oAXHPDRx-o71NXZBaT6MoO2gDfYMTyCvcNWdb7sPH45AAu0_QVTaVZ-zOXLHhwTLDAHfPzxv0tpwFZJNHMbKnbhB6CU1XZCa1xcizKDoL64gOBdqXg3WRfFzMIqLXdI32hVuj_vVWSMQYM4qVnbpMT__ZKb-keNWtFaGX9Ns_RmV_uZUr0MxUW8UNF2OwJk-9KeyeyI-4QBT1irEvpzSDRJSlPIOoFIxw1BvNjzIX6zW7g6WzsiKKi7ORUZtJ",
  takeaway: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoXpjPv98VCyvxdccExlt0r6P15c3NTDO7_JGXm7BpQx3POnrYMacfYXpYV8QSjZ-xcX5KrCJr64IDZqzh7Hp2lvn4tLnmvUSdgDeJshU-sFv6b5iCaCLRAW5ceTl7K-xWeqIGd6S6nQ5YG8quIr5Uo2c2dqsYXlWJeAEy4q7DAS4Zp-vylOqu0UFJF0cPbyZDvA9z98VSsAj_50AELu-YHFrpUrEUyeX167OKUgcJYaG3hrVuRykDuPIKYhK2JKHeoIslcxDWC83j",
  avatar1: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY9baLSDsHUIik7MENzc3YUi6iUILg1uqiqfh7hBwyzZ00tQB7vcMOUxWFQzttJwY4n93js9wsfnaqGwDS1z34liX1A1BE5IGxpEEOurZdm9uecNVeAz1yBSHdijkTH3o1f3CRgsIoc_C5lfxAClotux975g9JmajrdD4SDEUNxtm7BCNbyrM1qskL6i84q5KiWJxp9Zp-80a8PRFd8VqeanM0mo9S2dQquuE0Kn943ao5059d3wVKDjzS0jqaCUP90UboNaxKuOuX",
  avatar2: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4zeqKrcnQeLe1vC2-tD2cnQaFvBHt8vvOfZg_KzOBc-FRWYxP2u3L-O2c8z0q2hkjsabqJZmnwWmhyEzy37PcMWvbI_76Z0uPZg_2kfRHyRuKExsGWQvKlPZb0OnsS7yDiVVoeAiZoRVfekCcMV0jJ6xck5qxpSsOWxWAOjAGUWmO9rI4FXP0SMvwVeKUaUsIy5bJPio4Xah9cesuCavFLDTAtfOZCSqRMmSgwXPyHl6mRy0JR9XDQZVBt75fR44nD_q51v-ClQwG",
  avatar3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKNHCQ1OhsazW-7bl5OZYkzAIEEMxZhLtsF4kS_gb7KJEhtdOGJgQy_pE29511w5ufIMGbkiOCpbu8q8_kfmILUEoGuu7NxkuNfJ3LTemWraMtZUjicO2xXXJ3Oqfnk745YrH0X9Ty8ErRaeDmTwxeSkofs1b_TGMmaxbva5YwFsl1A8wXFAih__uu71_8blt3rPKlQTkWGnD9uyCygWll42HgmW_oFK4Ze0oFptBXScuFOwD5e-pOJO9S78nzW1VMhSlAO2PaNLYp"
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    title: "Açaí Tradicional",
    rating: 4.9,
    description: "O clássico cremoso com granola e banana.",
    price: 12.00,
    image: IMAGES.traditional
  },
  {
    id: 2,
    title: "Barcas Gigantes",
    rating: 5.0,
    description: "Ideal para dividir com a galera. Muita fartura!",
    price: 35.00,
    image: IMAGES.boat,
    badge: "Popular",
    badgeColor: "red"
  },
  {
    id: 3,
    title: "Smoothies",
    rating: 4.8,
    description: "Refrescância natural batida na hora.",
    price: 15.00,
    image: IMAGES.smoothie
  },
  {
    id: 4,
    title: "Potes Viagem",
    rating: 4.7,
    description: "Leve o sabor da Nevaska para o seu freezer.",
    price: 25.00,
    image: IMAGES.takeaway,
    badge: "Novo",
    badgeColor: "yellow"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    text: "Simplesmente o melhor açaí de BH! A textura é incrível e não vem com pedras de gelo. O atendimento pelo WhatsApp foi super rápido.",
    author: "Mariana Silva",
    type: "Cliente desde 2021",
    image: IMAGES.avatar1,
    stars: 5
  },
  {
    id: 2,
    text: "A barca gigante salvou meu domingo! Chegou intacta e muito bem montada. As frutas estavam super frescas. Recomendo demais!",
    author: "Lucas Mendes",
    type: "Belo Horizonte, MG",
    image: IMAGES.avatar2,
    stars: 5
  },
  {
    id: 3,
    text: "O creme de cupuaçu é sensacional. Adoro pedir os potes para ter em casa durante a semana. Preço justo e qualidade top.",
    author: "Fernanda Costa",
    type: "Cliente fiel",
    image: IMAGES.avatar3,
    stars: 4.5
  }
];