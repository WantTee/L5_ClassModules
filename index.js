import onlineBasket from 'D:/ProgWeb/onlineBasket.js';

basket1 = new onlineBasket(['apple','carrot'],'Josh',true,false);
basket2 = new onlineBasket(['screwdriver','hammer'],'Rayan',false,true);

baskets = [basket1,basket2];

baskets.forEach(i=>i.show());