/**
 * ==========================================================================
 * DESTINATION DATA PACKS FOR ALL 7 UPGRADED TRAVEL RECIPES
 * Verified Wikimedia Commons thumbnails + WGS84 coordinates + Bilingual Notes
 * Includes user field notes from Documents/여행리스트 (Dali-Kunming & Nanjing)
 * ==========================================================================
 */
(function (global) {
  "use strict";

  const IMG = {
    kmg_airport: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Fa%C3%A7ade_of_Kunming_Changshui_International_Airport_%2820180213180341%29.jpg/330px-Fa%C3%A7ade_of_Kunming_Changshui_International_Airport_%2820180213180341%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    km_station: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/%E9%AB%98%E5%A4%84%E4%BF%AF%E7%9E%B0%E6%98%86%E6%98%8E%E7%AB%99%E5%8C%97%E9%9D%A2.jpg/330px-%E9%AB%98%E5%A4%84%E4%BF%AF%E7%9E%B0%E6%98%86%E6%98%8E%E7%AB%99%E5%8C%97%E9%9D%A2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dali_station: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/%E5%A4%A7%E7%90%86%E7%AB%99_-_%E8%88%AA%E6%8B%8D_-_2026-05-15_02.jpg/330px-%E5%A4%A7%E7%90%86%E7%AB%99_-_%E8%88%AA%E6%8B%8D_-_2026-05-15_02.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dali_oldtown: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%E5%A4%A7%E7%90%86%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A8-2064560.jpg/330px-%E5%A4%A7%E7%90%86%E5%8F%A4%E5%9F%8E%E5%8D%97%E9%97%A8-2064560.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    three_pagodas: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Three_Pagodas_of_the_Chongsheng_Temple.jpg/330px-Three_Pagodas_of_the_Chongsheng_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    erhai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Erhai_lake%2C_Yunnan%2C_China.jpg/330px-Erhai_lake%2C_Yunnan%2C_China.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    cuihu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/55404-Kunming-Green-Lake-Park_%2828480729406%29.jpg/330px-55404-Kunming-Green-Lake-Park_%2828480729406%29.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    km_oldstreet: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/%E4%BA%94%E5%8D%8E%E5%8C%BA%E5%A4%A9%E9%99%85%E7%BA%BF_-_%E8%88%AA%E6%8B%8D_-_2025-05-16_04.jpg/330px-%E4%BA%94%E5%8D%8E%E5%8C%BA%E5%A4%A9%E9%99%85%E7%BA%BF_-_%E8%88%AA%E6%8B%8D_-_2025-05-16_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    xishan_longmen: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Mt.Xishan_in_Kunming_01.jpg/330px-Mt.Xishan_in_Kunming_01.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    haigeng: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/%E6%AD%A3%E5%A4%A7%E6%B2%B3%E4%B8%8E%E9%87%91%E5%AE%B6%E6%B2%B3%E4%BA%A4%E6%B1%87%E5%85%A5%E6%BB%87%E6%B1%A0%E5%8F%A3%E8%BF%9C%E7%9C%BA%E8%A5%BF%E5%B1%B1_-_panoramio_%282%29.jpg/330px-%E6%AD%A3%E5%A4%A7%E6%B2%B3%E4%B8%8E%E9%87%91%E5%AE%B6%E6%B2%B3%E4%BA%A4%E6%B1%87%E5%85%A5%E6%BB%87%E6%B1%A0%E5%8F%A3%E8%BF%9C%E7%9C%BA%E8%A5%BF%E5%B1%B1_-_panoramio_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    shilin: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Shilin%2C_Yunnan_24740.jpg/330px-Shilin%2C_Yunnan_24740.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    xizhou: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Xizhou_03.JPG/330px-Xizhou_03.JPG?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    shuanglang: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/%E5%A4%A7%E7%90%86%E5%8F%8C%E5%BB%8A-2489796.jpg/330px-%E5%A4%A7%E7%90%86%E5%8F%8C%E5%BB%8A-2489796.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    cangshan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/South_Jade_Cloud_Road.JPG/330px-South_Jade_Cloud_Road.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yuantong: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/%E6%98%86%E6%98%8E%E5%9C%86%E9%80%9A%E5%AF%BA.JPG/330px-%E6%98%86%E6%98%8E%E5%9C%86%E9%80%9A%E5%AF%BA.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yunnan_museum: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/%E4%BA%91%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86_2025-09-17_01.jpg/330px-%E4%BA%91%E5%8D%97%E7%9C%81%E5%8D%9A%E7%89%A9%E9%A6%86_2025-09-17_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    guandu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/%E5%AE%98%E6%B8%A1%E5%8F%A4%E9%95%87%E7%89%8C%E5%9D%8A_2025-09-18_01.jpg/330px-%E5%AE%98%E6%B8%A1%E5%8F%A4%E9%95%87%E7%89%8C%E5%9D%8A_2025-09-18_01.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    shuncheng: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/IM000190_-_panoramio.jpg/330px-IM000190_-_panoramio.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    xianhuabing: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/%E4%BA%91%E5%8D%97%E7%8E%AB%E7%91%B0%E9%B2%9C%E8%8A%B1%E9%A5%BC-2164122.jpg/330px-%E4%BA%91%E5%8D%97%E7%8E%AB%E7%91%B0%E9%B2%9C%E8%8A%B1%E9%A5%BC-2164122.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",

    dl_airport: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Dalian_Airport.jpg/330px-Dalian_Airport.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_donggang: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Xigang%2C_Dalian%2C_Liaoning%2C_China_-_panoramio_%2818%29.jpg/330px-Xigang%2C_Dalian%2C_Liaoning%2C_China_-_panoramio_%2818%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_zhongshan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/%E5%A4%A7%E8%BF%9E%E5%B8%82%E4%B8%AD%E5%B1%B1%E8%B7%AF.jpg/330px-%E5%A4%A7%E8%BF%9E%E5%B8%82%E4%B8%AD%E5%B1%B1%E8%B7%AF.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_xinghai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Xinghai_Square_.jpg/330px-Xinghai_Square_.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_bridge: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/%E6%98%9F%E6%B5%B7%E7%81%A3%E8%B7%A8%E6%B5%B7%E5%A4%A7%E6%A9%8B.jpg/330px-%E6%98%9F%E6%B5%B7%E7%81%A3%E8%B7%A8%E6%B5%B7%E5%A4%A7%E6%A9%8B.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_laohutan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/%E8%80%81%E8%99%8E%E6%BB%A9%E6%B5%B7%E6%B4%8B%E5%85%AC%E5%9B%AD%E6%AD%A3%E9%97%A8.jpg/330px-%E8%80%81%E8%99%8E%E6%BB%A9%E6%B5%B7%E6%B4%8B%E5%85%AC%E5%9B%AD%E6%AD%A3%E9%97%A8.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_jinshitan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/%E9%87%91%E7%9F%B3%E6%BB%A92.jpg/330px-%E9%87%91%E7%9F%B3%E6%BB%A92.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    dl_tram: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/DL3000_Tram.jpg/330px-DL3000_Tram.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",

    qd_zhanqiao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/%E9%9D%92%E5%B2%9B%E6%A0%88%E6%A1%A5_Ehemalige_Landungsbr%C3%BCcke_Qingdao.jpg/330px-%E9%9D%92%E5%B2%9B%E6%A0%88%E6%A1%A5_Ehemalige_Landungsbr%C3%BCcke_Qingdao.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_catholic: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/St_Michaels_Cathedral_West_Front.png/330px-St_Michaels_Cathedral_West_Front.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_xiaoyushan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/20240729_View_around_Xiaoyushan%2C_Qingdao.jpg/330px-20240729_View_around_Xiaoyushan%2C_Qingdao.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_badaguan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/%E9%9D%92%E5%B2%9B%E5%85%AB%E5%A4%A7%E5%85%B3%E8%8A%B1%E7%9F%B3%E6%A5%BC.jpg/330px-%E9%9D%92%E5%B2%9B%E5%85%AB%E5%A4%A7%E5%85%B3%E8%8A%B1%E7%9F%B3%E6%A5%BC.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_beer: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Tsingdao_Brewery.jpg/330px-Tsingdao_Brewery.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_wusi: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/51367-Qingdao_%28xiquinhosilva%29_-_Flickr.jpg/330px-51367-Qingdao_%28xiquinhosilva%29_-_Flickr.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_taidong: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Qingdao_Harbour_51341-Qingdao_%2849055637186%29.jpg/330px-Qingdao_Harbour_51341-Qingdao_%2849055637186%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_laoshan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/20240730_Dabiao_Mountain_of_Mount_Lao_01.jpg/330px-20240730_Dabiao_Mountain_of_Mount_Lao_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    qd_station: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Qingdao_Railway_Station_01.jpg/330px-Qingdao_Railway_Station_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",

    yt_station: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Yantai_Railway_Station.jpg/330px-Yantai_Railway_Station.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yt_changyu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Chateau-Changyu.jpg/330px-Chateau-Changyu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yt_penglai: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/PenglaiPavilion.jpg/330px-PenglaiPavilion.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yt_changdao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/20250518_Nanchangshan%2C_Shandong_03.jpg/330px-20250518_Nanchangshan%2C_Shandong_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yt_airport: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/%E7%83%9F%E5%8F%B0%E5%B8%82%2C_%E4%B8%AD%E5%9B%BD_Jun_25%2C_2019_09-24-19.jpeg/330px-%E7%83%9F%E5%8F%B0%E5%B8%82%2C_%E4%B8%AD%E5%9B%BD_Jun_25%2C_2019_09-24-19.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    yt_city: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Yantai2017.jpg/330px-Yantai2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",

    gz_airport: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Guangzhou_Baiyun_International_Airport_Terminal_2.jpg/330px-Guangzhou_Baiyun_International_Airport_Terminal_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_shamian: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/ShamianIsland.JPG/330px-ShamianIsland.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    fs_xiqiao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Xiqiaoshan2.jpg/330px-Xiqiaoshan2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    fs_zumiao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Foshan_Ancestral_Temple_39545-Foshan_%2849042476728%29.jpg/330px-Foshan_Ancestral_Temple_39545-Foshan_%2849042476728%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_chenclan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Chen_Clan_Ancestral_Hall_2025.06_02.jpg/330px-Chen_Clan_Ancestral_Hall_2025.06_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_guangxiao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/%E5%85%AD%E6%A6%95%E5%AF%BA%E5%A1%94%C2%B7%E5%85%AD%E6%A6%95%E5%AF%BA%C2%B7%E5%BB%A3%E5%B7%9E%C2%B7%EF%BC%88%E6%AD%A3%E5%8D%97%E6%96%B9%EF%BC%89.jpg/330px-%E5%85%AD%E6%A6%95%E5%AF%BA%E5%A1%94%C2%B7%E5%85%AD%E6%A6%95%E5%AF%BA%C2%B7%E5%BB%A3%E5%B7%9E%C2%B7%EF%BC%88%E6%AD%A3%E5%8D%97%E6%96%B9%EF%BC%89.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_cathedral: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Sacred_Heart_Cathedral_of_Guangzhou_2025.06_02.jpg/330px-Sacred_Heart_Cathedral_of_Guangzhou_2025.06_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_huacheng: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Huacheng_Square_Guangzhou.jpg/330px-Huacheng_Square_Guangzhou.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_tower: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Canton_Tower_20241027_%28cropped%29.jpg/330px-Canton_Tower_20241027_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_yongqing: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/WingHingFong.jpg/330px-WingHingFong.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_yuexiu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Yxp.JPG/330px-Yxp.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_museum: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Guangdong_Museum_20170915-2.jpg/330px-Guangdong_Museum_20170915-2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    gz_shangxiajiu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Shangxj.jpg/330px-Shangxj.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",

    nj_airport: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/%E5%8D%97%E4%BA%AC%E7%A6%84%E5%8F%A3%E6%9C%BA%E5%9C%BA%2C_2023-02-20.jpg/330px-%E5%8D%97%E4%BA%AC%E7%A6%84%E5%8F%A3%E6%9C%BA%E5%9C%BA%2C_2023-02-20.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_fuzimiao: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/KuiGuangGe_of_Nanjing_Confucian_Temple.jpg/330px-KuiGuangGe_of_Nanjing_Confucian_Temple.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_zhongshan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Sun_Yat-sen_Mausoleum_-_54400198691.jpg/330px-Sun_Yat-sen_Mausoleum_-_54400198691.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_mingxiaoling: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Nanjing_Ming_Xiaoling_2017.11.11_08-10-27.jpg/330px-Nanjing_Ming_Xiaoling_2017.11.11_08-10-27.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_museum: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Banner_of_Nanjing_Museum%2C_2015-06-20.jpg/330px-Banner_of_Nanjing_Museum%2C_2015-06-20.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_1912: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/The_1912_Commercial_Street_in_Nanjing_05_2012-09.JPG/330px-The_1912_Commercial_Street_in_Nanjing_05_2012-09.JPG?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_presidential: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/%E4%B8%AD%E5%8D%8E%E6%B0%91%E5%9B%BD%E6%80%BB%E7%BB%9F%E5%BA%9C%C2%B7%E5%8D%97%E4%BA%AC%C2%B7%E8%88%AA%E6%8B%8D.jpg/330px-%E4%B8%AD%E5%8D%8E%E6%B0%91%E5%9B%BD%E6%80%BB%E7%BB%9F%E5%BA%9C%C2%B7%E5%8D%97%E4%BA%AC%C2%B7%E8%88%AA%E6%8B%8D.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_jiming: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Jiming_Temple.JPG/330px-Jiming_Temple.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_xuanwu: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Taicheng_sunny.jpg/330px-Taicheng_sunny.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_xinjiekou: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Xinjiekou_night_view.jpg/330px-Xinjiekou_night_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_memorial: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/%E5%8D%97%E4%BA%AC%E5%A4%A7%E5%B1%A0%E6%9D%80%E7%BA%AA%E5%BF%B5%E9%A6%86%E5%A4%A7%E5%B1%A0%E6%9D%80%E5%8D%81%E5%AD%97%E6%9E%B6.jpg/330px-%E5%8D%97%E4%BA%AC%E5%A4%A7%E5%B1%A0%E6%9D%80%E7%BA%AA%E5%BF%B5%E9%A6%86%E5%A4%A7%E5%B1%A0%E6%9D%80%E5%8D%81%E5%AD%97%E6%9E%B6.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_meiling: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Chairman%27s_Residence_Gate_of_Nationalist_Government%2C_Nanking.jpg/330px-Chairman%27s_Residence_Gate_of_Nationalist_Government%2C_Nanking.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_niushoushan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Niusgoushan_Cultural_Park%2C_Nanjing%2C_China_-_09.jpg/330px-Niusgoushan_Cultural_Park%2C_Nanjing%2C_China_-_09.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_zhonghuamen: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/20240604_Zhonghua_Men.jpg/330px-20240604_Zhonghua_Men.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_deji: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/%E5%BE%B7%E5%9F%BA%E5%A4%96%E8%A7%82%E4%BF%AE%E6%AD%A3.jpg/330px-%E5%BE%B7%E5%9F%BA%E5%A4%96%E8%A7%82%E4%BF%AE%E6%AD%A3.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_avantgarde: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Facade_of_Libraire_Avant-Garde%28Wutai_Mountain_branch%29.jpg/330px-Facade_of_Libraire_Avant-Garde%28Wutai_Mountain_branch%29.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_yunjin: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Nanjing_Brocade_Research_Institute.jpg/330px-Nanjing_Brocade_Research_Institute.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    nj_sixdynasties: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/%E5%8D%97%E4%BA%AC%E5%85%AD%E6%9C%9D%E5%8D%9A%E7%89%A9%E9%A6%86.jpg/330px-%E5%8D%97%E4%BA%AC%E5%85%AD%E6%9C%9D%E5%8D%9A%E7%89%A9%E9%A6%86.jpg?utm_source=zh.wikipedia.org&utm_campaign=api&utm_content=thumbnail"
  };

  /* ------------------------------------------------------------------------
   * 1. DALI & KUNMING PACK (with user notes from Documents/여행리스트/대리-쿤밍)
   * ------------------------------------------------------------------------ */
  const dali_kunming = {
    defaultCenter: [25.04, 102.71],
    defaultZoom: 12,
    mapHeight: 460,
    isDashedSegment(a, b) {
      return (a === "km_station" && b === "dali_station") || (a === "dali_station" && b === "km_station");
    },
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "dali", label: "⛰️ 대리(얼하이)", nodeIds: ["dali_station", "dali_oldtown", "three_pagodas", "erhai_longkan"] },
      { key: "kunming", label: "🏙️ 쿤밍 시내", nodeIds: ["kmg_airport", "km_station", "cuihu_alley", "km_oldstreet", "xishan_longmen", "haigeng_A", "haihong_C", "dounan_market"] },
      { key: "all", label: "🗺️ 운남 전체" }
    ],
    filterRouteFocus(routeIds) {
      const hasDali = routeIds.includes("dali_oldtown");
      const hasKunming = routeIds.includes("cuihu_alley") || routeIds.includes("xishan_longmen") || routeIds.includes("km_oldstreet");
      if (hasDali && hasKunming) {
        return routeIds;
      }
      return routeIds;
    },
    nodes: {
      kmg_airport: {
        id: "kmg_airport", lat: 25.1019, lng: 102.9292, isHub: true,
        label: "쿤밍 창수이국제공항", zh: "昆明长水国际机场", py: "Kūnmíng Chángshuǐ Jīchǎng",
        badge: "입·출국 공항",
        koDesc: "국제선/국내선 환승 및 6호선 공항철도 출발지입니다. 국내선 환승 시 3C(CCC) 정식 인증 보조배터리 여부를 반드시 미리 점검하세요.",
        meta: "🚇 6호선 탕즈샹 하차 → 1·2호선 환승 · 🚕 시내 약 40~50분",
        img: IMG.kmg_airport
      },
      km_station: {
        id: "km_station", lat: 25.0161, lng: 102.7244, isHub: true,
        label: "쿤밍역 · 리바이 디자인호텔", zh: "昆明站 · 丽柏酒店(永安路49号)", py: "Kūnmíng Zhàn · Lìbǎi Jiǔdiàn",
        badge: "쿤밍 2연박 거점",
        koDesc: "고속열차 쿤밍역 바로 북쪽 관두구 융안루 49호 리바이 호텔이 쿤밍 베이스입니다. 하오웨톈디(0.9km)·완샹청(1.4km)·헝룽광장(1.7km) 모두 디디 5~10분 거리입니다.",
        meta: "🚄 다리역 고속철 2시간 · 🛒 도보 16분 거리에 허마(대열성점)",
        img: IMG.km_station
      },
      dali_station: {
        id: "dali_station", lat: 25.5882, lng: 100.2518, isHub: true,
        label: "다리역 (大理站 · 하관)", zh: "大理站", py: "Dàlǐ Zhàn",
        badge: "고속철 터미널",
        koDesc: "얼하이 남단 하관 시내에 있는 고속철 역입니다. 다리 고성 남문 숙소까지 디디로 25~35분 소요되며(약 45위안), D2 19:30 열차 전 17:50 출발이 안전합니다.",
        meta: "🚄 쿤밍역↔다리역 약 2시간 · 🚕 고성 남문 30분",
        img: IMG.dali_station
      },
      dali_oldtown: {
        id: "dali_oldtown", lat: 25.6897, lng: 100.1592, isHub: true,
        label: "다리 고성 · 서위 숙소 (남문)", zh: "大理古城 · 大理舍予隐秘花园客栈(南门新村66号)", py: "Dàlǐ Gǔchéng · Shèyǔ Kèzhàn",
        badge: "확정 1박 숙소",
        koDesc: "정정 반영된 실제 다리 숙소는 고성 남문 바로 밖 '서위 인미화원 객잔(大理市南门村委会南门新村66号)'입니다. 런민루·푸싱루 먹거리와 카오루산·시저우바바를 도보로 즐기기 최적입니다.",
        meta: "🏨 남문 도보권 · 🧀 카오루산·시저우바바·풍화설월 맥주",
        img: IMG.dali_oldtown
      },
      three_pagodas: {
        id: "three_pagodas", lat: 25.7086, lng: 100.1476, isHub: false,
        label: "숭성사 삼탑 (崇圣寺三塔)", zh: "崇圣寺三塔文化旅游区", py: "Chóngshèng Sì Sāntǎ",
        badge: "다리 천년 랜드마크",
        koDesc: "창산(苍山)을 배경으로 당나라 남조국 시대에 세워진 세 개의 탑입니다. 오전 일찍 방문하면 삼탑 반영 포토존(聚影池)을 한적하게 담을 수 있습니다.",
        meta: "⏱️ 전동카트 추천 1.5시간 · 고성 북문에서 10분",
        img: IMG.three_pagodas
      },
      erhai_longkan: {
        id: "erhai_longkan", lat: 25.7145, lng: 100.1932, isHub: false,
        label: "얼하이 생태회랑 (롱칸·차이춘)", zh: "洱海生态廊道 · 龙龛/才村码头", py: "Ěrhǎi Shēngtài Lángdào",
        badge: "일출·자전거 호안",
        koDesc: "자동차 진입이 통제된 고원 호수 보행·자전거 길입니다. 붉은 메타세쿼이아와 갈매기, 잔잔한 얼하이 수면을 따라 2~3km만 가볍게 걸어도 좋습니다.",
        meta: "🚲 공유 자전거·산책 추천 · 고성에서 디디 15분",
        img: IMG.erhai
      },
      cuihu_alley: {
        id: "cuihu_alley", lat: 25.0485, lng: 102.7037, isHub: false,
        label: "취호공원 · 황공동가 · 문림가", zh: "翠湖公园 · 黄公东街 · 文林街", py: "Cuìhú Gōngyuán · Huánggōng Dōngjiē",
        badge: "쿤밍 도심 감성 산책",
        koDesc: "11월이면 시베리아 붉은부리갈매기 떼가 날아드는 도심 호수와, 노란 담장 사진 명소 황공동가·독립카페 골목 문림가가 바로 이어집니다.",
        meta: "⏱️ D4 오전 90분 · ☕ 골목 카페·로컬 브런치",
        img: IMG.cuihu
      },
      km_oldstreet: {
        id: "km_oldstreet", lat: 25.0398, lng: 102.7115, isHub: false,
        label: "곤명노가 · 순청 연계 구역", zh: "昆明老街 · 文明街", py: "Kūnmíng Lǎojiē · Wénmíngjiē",
        badge: "구시가지 먹거리",
        koDesc: "청나라·민국 시대 목조 상가와 노포가 남은 쿤밍 구도심입니다. '자화 셴화빙(正义路64号)' 갓 구운 장미 파이와 '비둔 커피(文明街34号)'를 묶고 순청 쇼핑센터로 이어집니다.",
        meta: "🍪 갓 구운 꽃파이 시식 · 순청 도보 8분",
        img: IMG.km_oldstreet
      },
      xishan_longmen: {
        id: "xishan_longmen", lat: 24.9502, lng: 102.6365, isHub: false,
        label: "서산 용문 · 전지호 케이블카", zh: "西山龙门 · 滇池索道", py: "Xīshān Lóngmén",
        badge: "절벽 석각 전망",
        koDesc: "고야(高峣)에서 관광버스로 올라 절벽을 깎아 만든 용문 석굴과 '용문'을 지난 뒤, 편도 전지호 횡단 케이블카(滇池索道)를 타고 호수 건너 해경공원으로 내려옵니다.",
        meta: "🚡 단방향 연계 권장 (계단 하행 최소화)",
        img: IMG.xishan_longmen
      },
      haigeng_A: {
        id: "haigeng_A", lat: 24.9612, lng: 102.6552, isHub: false,
        label: "해경공원 · 해경대패 (A코스)", zh: "海埂公园 · 海埂大坝", py: "Hǎigěng Dàbà",
        badge: "호안 갈매기 명소",
        koDesc: "케이블카 하차 지점(해경공원)에서 바로 이어지는 전지호 대표 호안 산책로입니다. 11월 맑은 오후에 서산 전경과 갈매기를 보기 가장 편합니다.",
        meta: "⏱️ 산책 45~60분 · 해질녘 역광 주의",
        img: IMG.haigeng
      },
      haihong_C: {
        id: "haihong_C", lat: 24.9501, lng: 102.6811, isHub: false,
        label: "해홍습지 · 동쪽 호안 (C코스)", zh: "海洪湿地公园", py: "Hǎihóng Shīdì",
        badge: "메타세쿼이아 수변",
        koDesc: "물속 메타세쿼이아 숲 사이로 투명 카약을 탈 수 있는 조용한 호안 공원입니다. A코스(해경) 또는 C코스(해홍) 중 하나를 택해 여유를 지킵니다.",
        meta: "🚕 해경에서 디디 10분 · 🌲 11월 단풍 수림",
        img: IMG.erhai
      },
      dounan_market: {
        id: "dounan_market", lat: 24.9065, lng: 102.7795, isHub: false,
        label: "두난 꽃시장 (야간 도매 20:30~)", zh: "斗南花市 · 花花世界", py: "Dòunán Huāshì",
        badge: "아시아 최대 야간 화훼",
        koDesc: "20:30~새벽 02:00에 열리는 거대한 생화 경매·도매 현장을 구경하는 야간 선택 코스입니다. 한국 입국 검역상 생화는 반입이 불가하므로 현장에서 눈으로 즐기세요.",
        meta: "🚇 4호선 진구이제역 또는 디디 25분 · ⛔ 생화 반입 금지",
        img: IMG.xianhuabing
      },
      shilin_karst: {
        id: "shilin_karst", lat: 24.8128, lng: 103.3245, isHub: false,
        label: "석림 풍경구 (2안 보존본)", zh: "石林风景名胜区", py: "Shílín Fēngjǐngqū",
        badge: "세계자연유산 카르스트",
        koDesc: "2억 7천만 년 전 바다 밑 석회암이 융기해 만든 돌기둥 숲입니다. 쿤밍 3박 집중본(Plan 2) 선택 시 오전에 전용 차량·무쇼핑 투어로 다녀옵니다.",
        meta: "🚐 쿤밍역 약 1시간 20분 · 관람 3시간",
        img: IMG.shilin
      }
    },
    extraPois: [
      {
        id: "xizhou", kind: "sight", lat: 25.8535, lng: 100.1342,
        label: "시저우 고진 · 시저우바바 본고장", zh: "喜洲古镇", py: "Xǐzhōu Gǔzhèn",
        badge: "★ 백족 전통 마을",
        koDesc: "백족 전통 가옥 '조벽(照壁)'과 논밭 뷰 모퉁이 다락방(转角楼)이 유명한 고진입니다. 바삭한 겹파이 '시저우바바(장미 단맛/파 짠맛)'의 원조지만, 1박 일정이면 다리 고성 안에서도 맛볼 수 있습니다.",
        meta: "🚗 고성 북쪽 약 35분 · 🥧 장미·파 겹파이 본고장",
        img: IMG.xizhou
      },
      {
        id: "shuanglang", kind: "sight", lat: 25.9102, lng: 100.1935,
        label: "솽랑 고진 (얼하이 동쪽 해안)", zh: "双廊古镇", py: "Shuāngláng Gǔzhèn",
        badge: "★ 얼하이 동쪽 뷰",
        koDesc: "창산과 얼하이를 정면으로 마주보는 예술인·카페 마을입니다. 1박 일정에서는 서쪽 생태회랑에 집중하고, 다리 2박 이상 여유 시 추천합니다.",
        meta: "🚗 고성에서 호수 우회 50분",
        img: IMG.shuanglang
      },
      {
        id: "cangshan", kind: "sight", lat: 25.6725, lng: 100.1230,
        label: "창산 감통 케이블카 (苍山感通索道)", zh: "苍山感通索道", py: "Cāngshān Gǎntōng Suǒdào",
        badge: "★ 산악 케이블카",
        koDesc: "해발 2,500m 중턱 청벽계(清碧溪)와 얼하이 전체를 내려다보는 비교적 완만한 케이블카 코스입니다.",
        meta: "⏱️ 왕복 2시간 · 고성 남문 디디 15분",
        img: IMG.cangshan
      },
      {
        id: "yuantong", kind: "sight", lat: 25.0512, lng: 102.7128,
        label: "원통사 (쿤밍 천년 사찰)", zh: "昆明圆通寺", py: "Kūnmíng Yuántōng Sì",
        badge: "★ 도심 숨은 사찰",
        koDesc: "산비탈을 '내려가며' 참배하는 독특한 구조의 1,200년 당나라 사찰로 취호공원 동쪽 도보 10분 거리입니다.",
        meta: "🚶 취호 동문 도보 10분 · 🎟️ 입장 약 6위안",
        img: IMG.yuantong
      },
      {
        id: "yunnan_museum", kind: "sight", lat: 24.9482, lng: 102.7556,
        label: "윈난성 박물관 (우천 실내 최고)", zh: "云南省博物馆", py: "Yúnnánshěng Bówùguǎn",
        badge: "★ 고대 전·남조 유물",
        koDesc: "고대 전국시대 청동 우거(牛虎铜案)부터 남조·대리국 불상, 윈난 소수민족 복식까지 무료로 둘러보기 좋은 대형 국립박물관입니다.",
        meta: "🎟️ 무료(여권 지참) · 비 오는 날 2~3시간 최적",
        img: IMG.yunnan_museum
      },
      {
        id: "guandu", kind: "food", lat: 24.9565, lng: 102.7618,
        label: "관두고진 · 우동주은 박물관", zh: "官渡古镇 · 乌铜走银博物馆", py: "Guāndù Gǔzhèn · Wūtóng Zǒuyín",
        badge: "🍲 전통 공예 & 간식",
        koDesc: "검은 구리에 은 문양을 입히는 '우동주은' 무료 전시장(09:00~17:30)과 쫀득한 '관도 바바(官渡粑粑·18시 전후 마감)', 량미셴을 즐기는 옛 마을입니다.",
        meta: "🏺 우동주은 공예 감상 · 🥙 眼镜粑粑 간식 (18시 이전)",
        img: IMG.guandu
      },
      {
        id: "yunfang", kind: "sight", lat: 25.0218, lng: 102.7072,
        label: "윈팡 문화창의원 · 방직박물관", zh: "云纺博物馆 (环城南路668号)", py: "Yúnfǎng Bówùguǎn",
        badge: "★ 근대 산업유산",
        koDesc: "호텔(융안루 49호)과 같은 환청난루 생활권의 옛 방직공장 전시장(화~일 10~21시)입니다. 북쪽 锯齿厂房 도서관과 위치를 헷갈리지 마세요.",
        meta: "🚕 호텔 디디 8분 · 산업건축 무료 전시",
        img: IMG.km_oldstreet
      },
      {
        id: "km_mixc", kind: "shop", lat: 25.0294, lng: 102.7340,
        label: "쿤밍 완샹청 (종합몰 평가 1위·92점)", zh: "昆明万象城 (官渡区环城南路1号)", py: "Kūnmíng Wànxiàngchéng",
        badge: "🛍️ 호텔 1.4km · Olé 마트",
        koDesc: "사용자 몰 비교(숙소 거리 30% 반영) 92점 최상위 후보! 호텔에서 1.4km(차량 7분), 약 14만㎡ 규모의 세련된 신축 몰로 Olé 고급 마트·식음·휴식이 완벽합니다.",
        meta: "🚗 호텔 1.4km(7분) · 🛒 Olé 마트·쾌적한 카페 휴식",
        img: IMG.shuncheng
      },
      {
        id: "haoyuetiandi", kind: "shop", lat: 25.0220, lng: 102.7137,
        label: "하오웨톈디 (허마 대열성점·91점)", zh: "好悦天地 (原昆明大悦城 · 盒马鲜生)", py: "Hǎoyuè Tiāndì",
        badge: "🛍️ 도보 16분 최근거리 마트",
        koDesc: "호텔에서 직선 0.9km, 실제 도보 1.2km(16분)의 가장 가까운 대형몰이자 '허마셴성(盒马鲜生 大悦城店, B호동 B1)' 위치입니다. 마트·먹거리·과자 장보기에 최적입니다.",
        meta: "🚶 호텔 도보 16분 · 🛒 B동 B1 허마셴성(레이스/차/산자오)",
        img: IMG.shuncheng
      },
      {
        id: "springcity66", kind: "shop", lat: 25.0369, lng: 102.7216,
        label: "쿤밍 헝룽광장 (91점 · 럭셔리 몰)", zh: "昆明恒隆广场 (Spring City 66)", py: "Kūnmíng Hénglóng Guǎngchǎng",
        badge: "🛍️ 공간·하이엔드 구경",
        koDesc: "호텔 1.7km 거리 16만㎡급 대표 럭셔리 몰입니다. 샹이화스(상이제)와 이어져 있어 대도시 하이엔드 상업 공간과 카페를 구경할 때 좋습니다.",
        meta: "🚕 호텔 1.7km · ☕ 공간·하이엔드 브랜드 구경",
        img: IMG.shuncheng
      },
      {
        id: "shuncheng", kind: "shop", lat: 25.0355, lng: 102.7075,
        label: "순청 쇼핑센터 (노가 연계·84점)", zh: "顺城购物中心 · 盒马顺城店", py: "Shùnchéng Gòuwù Zhōngxīn",
        badge: "🛍️ 노가 쇼핑 1순위",
        koDesc: "곤명노가(D3 저녁)와 도보로 묶기 가장 좋은 쇼핑 거점입니다. Apple 직영점·MUJI·순청 허마셴성이 모여 있어 전홍차(滇红)·바오산 커피·꽃파이 상자 일괄 구매에 최적입니다.",
        meta: "🚶 노가 바로 옆 · 🛒 B1 순청 허마 + Apple·MUJI",
        img: IMG.shuncheng
      },
      {
        id: "jiahua_oldstreet", kind: "shop", lat: 25.0394, lng: 102.7102,
        label: "자화 셴화빙(노가점) & 비둔 커피", zh: "嘉华鲜花饼(正义路64号) · 比顿咖啡(文明街34号)", py: "Jiāhuá Xiānhuābǐng · Bǐdùn Kāfēi",
        badge: "🍪 갓 구운 꽃파이·바오산 원두",
        koDesc: "노가 정이루 64호 매장에서 당일 구운 따뜻한 장미/자스민 꽃파이를 시식하고(상자 선물은 순청 또는 개봉 전 개별포장), 문명가 34호 비둔 커피에서 윈난 바오산 원두·드립백을 확인하세요.",
        meta: "🍪 당일 구운 파이는 현지 섭취 · 상온 개별포장 선물용",
        img: IMG.xianhuabing
      }
    ],
    extraDecks: [
      {
        title: "윈난 식문화 · 특산 주류 · 비구매 전통 공예 감상",
        badge: "문서 노트 반영",
        items: [
          {
            name: "다리·쿤밍 길거리 간식 & 백족·이족 발효 식탁",
            zh: "烧饵块 · 烤乳扇 · 喜洲粑粑 · 烧豆腐 · 罐罐奶",
            sub: "아침엔 구운 쌀떡 샤오얼콰이(微辣)와 소궈미셴, 고성에선 장미잼을 바른 우유 시트 카오루산·시저우바바·건수이 구운 두부(烧豆腐)·토기 항아리 밀크티 관관나이(罐罐奶)가 별미입니다."
          },
          {
            name: "비구매 전통 공예 & 야간 도매 화훼 감상",
            zh: "白族扎染 · 乌铜走银 · 瓦猫 · 锔瓷 · 斗南花市",
            sub: "주청/고성의 백족 쪽빛 홀치기염색(扎染), 관도고진 우동주은(乌铜走银) 금속공예, 지붕 수호수 와마오(瓦猫), 도자기 금속수리 쥐츠(锔瓷), 20:30 이후 두난 꽃시장 도매 경매 현장은 사 오지 않고 구경만 해도 압도적입니다."
          },
          {
            name: "윈난 지역 맥주·소곡 백주 & 마트 간식 픽",
            zh: "风花雪月 · 杨林肥酒 · 鹤庆乾酒 · 洱宝雕梅 · 酸角糕",
            sub: "다리 라거 '풍화설월/V8', 숭밍 초록 약재 술 '양린페이주', 허칭 보리 백주 '허칭첸주', 얼위안 '얼바오 화매이/댜오메이', 양비 호두사탕, 메밀차 쿠챠오, 레이스 오이/홍샤오맛·왕라오지·예수 코코넛을 허마에서 가볍게 담아보세요."
          }
        ]
      },
      {
        title: "쿤밍 몰 점수 비교(거리 30%) & 한국 검역 완벽 구분",
        badge: "리바이 호텔 기준",
        items: [
          {
            name: "리바이 호텔 기준 4대 쇼핑 거점 역할 분담",
            zh: "万象城(92점) · 好悦天地(91점) · 恒隆(91점) · 顺城(84점)",
            sub: "가까운 마트만 갈 땐 도보 16분 하오웨톈디(B동 B1 허마 대열성점), 깔끔한 종합몰·Olé는 1.4km 완샹청, 하이엔드 구경은 1.7km 헝룽, 노가 관광과 연계한 선물 일괄 구매는 순청 허마로 나누면 가장 효율적입니다."
          },
          {
            name: "⭕ 한국 반입 가능(상온 밀봉·비육류 선물)",
            zh: "滇红 · 云南咖啡 · 独立包装鲜花饼 · 山楂 · 非肉类鸡枞油",
            sub: "전홍차 소포장 잎차·바오산 원두/드립백·개별 포장 상온 꽃파이·산사과자·산자오 가공 젤리·감자칩·고기 성분 없는 밀봉 버섯고추기름(鸡枞油). 단, 귀국일(D4)에 몰아서 사지 말고 D3 시내에서 미리 챙기세요."
          },
          {
            name: "❌ 한국 반입 불가(진공포장도 면제 안 됨)",
            zh: "宣威火腿 · 肉脯/鸭脖 · 生野菌 · 鲜花 · 生水果 · 乳制品",
            sub: "쉬안웨이 햄(생햄 꽃파이/월병 포함)·육포·오리목(周黑鸭)·유제품(루산/루빙 치즈)·신선 야생버섯·두난 생화·생호두·생과일(석류/감)은 검역 몰수·과태료 대상이므로 모두 현지에서만 소비하세요."
          }
        ]
      }
    ],
    extraShopDict: [
      { cat: "shop", step: "92점 · 1.4km", ko: "쿤밍 완샹청 (Olé 마트)", zh: "昆明万象城", py: "Kunming Wanxiangcheng" },
      { cat: "shop", step: "91점 · 0.9km", ko: "하오웨톈디 (허마 대열성점)", zh: "好悦天地 (盒马鲜生大悦城店)", py: "Haoyue Tiandi" },
      { cat: "shop", step: "91점 · 1.7km", ko: "쿤밍 헝룽광장 (Spring City 66)", zh: "昆明恒隆广场", py: "Kunming Henglong Guangchang" },
      { cat: "shop", step: "84점 · 노가연계", ko: "순청 쇼핑센터 (허마 순청점)", zh: "顺城购物中心 (盒马顺城店)", py: "Shuncheng Gouwu Zhongxin" },
      { cat: "shop", step: "노가 빵/커피", ko: "자화 셴화빙(정이루) · 비둔커피", zh: "嘉华鲜花饼(正义路64号) · 比顿咖啡(文明街34号)", py: "Jiahua Xianhuabing · Bidun Kafei" }
    ]
  };

  /* ------------------------------------------------------------------------
   * 2. DALIAN SHARED CORE (used by both dalian_route.html & dalian.html)
   * ------------------------------------------------------------------------ */
  const dalianNodes = {
    airport: {
      id: "airport", lat: 38.9657, lng: 121.5386, isHub: true,
      label: "저우수이쯔 국제공항", zh: "大连周水子国际机场", py: "Dàlián Zhōushuǐzǐ Jīchǎng",
      badge: "공항 관문",
      koDesc: "대련 도심 바로 북서쪽에 맞닿아 있어 둥강/중산광장까지 지하철 2호선 또는 디디로 25~30분이면 닿는 매우 접근성 좋은 공항입니다.",
      meta: "🚇 지하철 2호선 직결 · 🚕 시내 25~30분",
      img: IMG.dl_airport
    },
    donggang: {
      id: "donggang", lat: 38.9288, lng: 121.6815, isHub: true,
      label: "둥강(동항) 베니스 운하 · 베이스", zh: "大连东港商务区 · 东方威尼斯水城", py: "Dōnggǎng Shāngwùqū · Wēinísī Shuǐchéng",
      badge: "베이스 거점",
      koDesc: "동방베니스 수성 운하와 해변 데크, 분수쇼 광장이 모인 둥강 숙소 거점입니다. 저녁 야경 산책과 조용한 휴식, 공항·도심 이동 균형이 뛰어납니다.",
      meta: "🚇 2호선 둥강역 · 🛶 수성 운하 야경",
      img: IMG.dl_donggang
    },
    city: {
      id: "city", lat: 38.9221, lng: 121.6416, isHub: false,
      label: "중산광장 · 201번 백년 전차", zh: "中山广场 · 201路有轨电车", py: "Zhōngshān Guǎngchǎng",
      badge: "근대 건축 & 전차",
      koDesc: "10개의 도로가 방사형으로 뻗은 원형 광장 주변에 르네상스·고딕·바르크 양식 근대 건축물 10동이 빙 둘러서 있습니다. 바로 앞 201번 노면전차 구간이 백미입니다.",
      meta: "🚊 201번 목재 노면전차 · 야간 조명 산책",
      img: IMG.dl_zhongshan
    },
    xinghai: {
      id: "xinghai", lat: 38.8825, lng: 121.5882, isHub: false,
      label: "성해광장 & 성해만 해상대교", zh: "星海广场 · 星海湾跨海大桥", py: "Xīnghǎi Guǎngchǎng",
      badge: "대련 1순위 야경",
      koDesc: "아시아 최대 규모 원형 광장과 바다 위를 가로지르는 복층 해상대교가 어우러진 대련 최고 랜드마크입니다. 연화산 전망대에서 내려다보는 대교 야경이 일품입니다.",
      meta: "🚇 1호선 싱하이광창역 · 🌉 해상대교 야경",
      img: IMG.dl_xinghai
    },
    lianhuashan: {
      id: "lianhuashan", lat: 38.8891, lng: 121.6134, isHub: false,
      label: "연화산 관경대 (360° 파노라마)", zh: "莲花山观景台", py: "Liánhuāshān Guānjǐngtái",
      badge: "대교 뷰 정상",
      koDesc: "성해광장 동쪽 해안 산 정상(해발 259m)에서 성해만 대교와 대련 반도를 한눈에 담는 전망대입니다. 셔틀/모노레일을 타면 체력을 아낄 수 있습니다.",
      meta: "🌅 노을·야경 명소 · 관광차 이용 추천",
      img: IMG.dl_bridge
    },
    southcoast: {
      id: "southcoast", lat: 38.8752, lng: 121.6442, isHub: false,
      label: "빈해로(滨海路) 남부해안 데크", zh: "滨海路木栈道 · 渔人码头", py: "Bīnhǎilù · Yúrén Mǎtóu",
      badge: "해안 트레킹",
      koDesc: "절벽과 바다 사이를 따라 뻗은 나무 데크길(木栈道)입니다. 북대교·푸자좡·어인부두 구간이 특히 아름다워 날씨 맑은 날 오전 산책에 최적입니다.",
      meta: "🌊 맑은 날 1시간 가볍게 걷기 · 🦞 어인부두 연계",
      img: IMG.dl_bridge
    },
    heishijiao: {
      id: "heishijiao", lat: 38.8721, lng: 121.5594, isHub: false,
      label: "헤이스자오 · 성야 해양세계", zh: "黑石礁 · 圣亚海洋世界", py: "Hēishíjiāo · Shèngyà Hǎiyáng Shìjiè",
      badge: "폭염·우천 실내 대안",
      koDesc: "검은 화산암 갯바위 해안과 성야 해저터널 아쿠아리움이 있어 폭염이나 비 오는 날 체력을 아끼면서 관람하기 좋습니다.",
      meta: "🐠 실내 수족관 2시간 · 🚇 1호선 헤이스자오역",
      img: IMG.dl_laohutan
    },
    xianlu: {
      id: "xianlu", lat: 38.9145, lng: 121.5948, isHub: false,
      label: "시안루(西安路) 상권 · 루즈벨트", zh: "西安路商圈 · 罗斯福广场", py: "Xī'ānlù Shāngquān",
      badge: "실내 먹방·쇼핑 허브",
      koDesc: "지하철 1·2호선이 만나는 대련 최대 번화가 중 하나로, 대형 몰 지하 식당가(창싱시장·루즈벨트)와 멘지·해물만두 맛집이 밀집해 비 오는 날도 쾌적합니다.",
      meta: "🚇 1·2호선 환승역 · 🛍️ 몰·마트 집결",
      img: IMG.dl_zhongshan
    },
    laohutan: {
      id: "laohutan", lat: 38.8736, lng: 121.6738, isHub: false,
      label: "라오후탄(호랑이 해변) 해양공원", zh: "老虎滩海洋公园", py: "Lǎohǔtān Hǎiyáng Gōngyuán",
      badge: "남부 해안 핵심",
      koDesc: "어인부두와 이어진 대형 해양 테마파크이자 군호 조각·산호관·극지관이 모인 해변 유원지입니다. 빈해로 남부해안의 동쪽 끝 거점입니다.",
      meta: "🐬 극지·해양관 · 어인부두 옆",
      img: IMG.dl_laohutan
    },
    russian_st: {
      id: "russian_st", lat: 38.9281, lng: 121.6305, isHub: false,
      label: "러시아 풍정거리 (团结街)", zh: "大连俄罗斯风情街", py: "Éluósī Fēngqíngjiē",
      badge: "유럽풍 건축 골목",
      koDesc: "승리교 북쪽 400m 거리에 100년 전 제정 러시아 시대 건축물이 남아 있는 이국적인 거리입니다. 가볍게 30분 산책과 기념품 구경에 알맞습니다.",
      meta: "⏱️ 산책 30~40분 · 중산광장 도보 12분",
      img: IMG.dl_tram
    },
    jinshitan: {
      id: "jinshitan", lat: 39.0762, lng: 122.0014, isHub: false,
      label: "금석탄(진스탄) 국가특구 · 지질공원", zh: "金石滩国家旅游度假区", py: "Jīnshítān Dùjiàqū",
      badge: "해안 기암괴석",
      koDesc: "지하철 3호선 쾌철로 50분이면 닿는 대련 동북쪽 해안 특구입니다. 6억 년 퇴적암이 만든 공룡목 바위와 십리 황금해변을 감상합니다.",
      meta: "🚈 3호선 종점 · ⏱️ 반일~종일",
      img: IMG.dl_jinshitan
    }
  };

  const dalianExtraPois = [
    {
      id: "yufucun", kind: "sight", lat: 38.8758, lng: 121.6815,
      label: "어인부두 (다채로운 유럽 항구)", zh: "渔人码头 (老虎滩)", py: "Yúrén Mǎtóu",
      badge: "★ 해질녘 항구 카페",
      koDesc: "등대와 알록달록한 북유럽풍 건물, 어선 정박지가 어우러진 대련 최고 인기 항구 포토스팟입니다. 라오후탄 바로 옆이라 빈해로 산책 끝 코스로 완벽합니다.",
      meta: "☕ 바다 앞 노천 카페 · 🦞 해산물 식당",
      img: IMG.dl_laohutan
    },
    {
      id: "bangchuidao", kind: "sight", lat: 38.8912, lng: 121.7095,
      label: "방추이섬 해안 풍경구 (棒棰岛)", zh: "棒棰岛景区", py: "Bàngchuídǎo",
      badge: "★ 맑은 해수 해변",
      koDesc: "둥강 남쪽 소나무 숲길을 지나 맑은 자갈 해변과 방망이 모양 섬을 마주하는 조용한 명소입니다.",
      meta: "🚕 둥강 10~15분 · 대련 최고 수질 해변",
      img: IMG.dl_jinshitan
    },
    {
      id: "tram_museum", kind: "transit", lat: 38.9212, lng: 121.6352,
      label: "201번 백년 목재 노면전차 구간", zh: "201路百年有轨电车 (华乐街-兴工街)", py: "201 Lù Diànchē",
      badge: "🚄 움직이는 100년 유산",
      koDesc: "1909년부터 운행 중인 구형 녹색 목재 객차를 그대로 체험할 수 있는 대련의 명물 대중교통입니다. 알리페이 교통카드(약 2위안)로 탑승하세요.",
      meta: "🚊 낡은 201번 구형차 노선 · 🎟️ 1~2위안",
      img: IMG.dl_tram
    },
    {
      id: "zhongyuan_food", kind: "food", lat: 38.9245, lng: 121.6225,
      label: "중위안(中原) 야시장·먹자거리", zh: "中原小吃街", py: "Zhōngyuán Xiǎochījiē",
      badge: "🍲 철판오징어·멘지",
      koDesc: "칭니와차오 인근 골목에 철판 오징어구이·대련 멘지·구운 냉면·가리비 당면구이 등 현지 길거리 음식이 모인 먹자골목입니다.",
      meta: "🦑 철판오징어(铁板鱿鱼) · 🍲 대련 멘지",
      img: IMG.dl_zhongshan
    },
    {
      id: "pavilion_dl", kind: "shop", lat: 38.9206, lng: 121.6264,
      label: "파빌리온 몰 (柏威年购物中心)", zh: "大连柏威年购物中心", py: "Bǎiwēinián Gòuwù Zhōngxīn",
      badge: "🛍️ 도심 중심 쇼핑 1위",
      koDesc: "칭니와차오(중산광장 서쪽)에 위치한 대련 대표 현대식 종합몰입니다. 지하 대형 마트와 6층 먹거리·카페, 우천 시 쾌적한 실내 휴식이 완벽합니다.",
      meta: "🚇 2호선 칭니와차오역 직결 · 🛒 지하 마트·디저트",
      img: IMG.dl_zhongshan
    },
    {
      id: "olympia66", kind: "shop", lat: 38.9138, lng: 121.6132,
      label: "헝룽광장 (올림피아 66)", zh: "大连恒隆广场 (Olympia 66)", py: "Dàlián Hénglóng Guǎngchǎng",
      badge: "🛍️ 초대형 복합몰",
      koDesc: "22만㎡ 이상 규모의 초대형 럭셔리·라이프스타일 몰(시청 서쪽 인민체육장 옆)로 아이스링크·전시 공간과 고급 식당·카페 선택지가 매우 넓습니다.",
      meta: "🚇 2호선 인민광창역 · 🏬 비·폭염 회피 3시간 코스",
      img: IMG.dl_zhongshan
    },
    {
      id: "donggang_kaisa", kind: "shop", lat: 38.9268, lng: 121.6695,
      label: "둥강 카이단광장 (凱丹广场)", zh: "大连凯丹广场 (东港)", py: "Kǎidān Guǎngchǎng",
      badge: "🛍️ 둥강 숙소 앞 몰",
      koDesc: "둥강 베니스 운하 옆에 있어 귀가 전 마트 장보기와 깔끔한 식사, 카페 휴식을 해결하기 가장 가까운 몰입니다.",
      meta: "🚶 둥강 숙소 도보권 · 🛒 저녁 장보기 편리",
      img: IMG.dl_donggang
    }
  ];

  const dalianDecks = [
    {
      title: "대련 랴오둥 해산물 식문화 · 비구매 전통 체험",
      badge: "식문화 · 로컬 감상",
      items: [
        {
          name: "바다와 둥베이(동북)가 만난 '대련 상차림'",
          zh: "海肠捞饭 · 鲅鱼水饺 · 脆皮海胆 · 咸鱼饼子",
          sub: "오독한 개불 볶음소스를 밥에 비빈 하이창라오판(海肠捞饭), 두툼한 삼치 물만두, 성게알 계란찜, 바삭한 전분 묵 구이 '대련 멘지(焖子)'가 대련을 대표합니다."
        },
        {
          name: "사 오지 않고 현지에서 보고 즐기는 3대 명물",
          zh: "201路百年电车 · 中山广场近代建筑 · 大连贝雕",
          sub: "100년 넘게 달리는 녹색 목재 201번 노면전차 탑승, 중산광장 10개 근대 건축 야경 감상, 조개 껍질 얇게 깎아 입체 그림을 만드는 무형문화재 '다롄 베이다오(조개공예)' 전시는 현지 감상용으로 최고입니다."
        },
        {
          name: "대련 명산 과일 · 맥주 & 현 소비 간식",
          zh: "大连大樱桃 · 瓦房店苹果 · 凯龙/大雪啤酒",
          sub: "초여름(5~7월) 대련 체리(大樱桃)와 와팡뎬 사과, 차가운 가이룽/다쉐 현지 맥주, 따끈한 오징어 철판구이는 현지에서 신선할 때 드시는 것이 정답입니다."
        }
      ]
    },
    {
      title: "대련 동선별 쇼핑 거점 & 한국 검역 기준",
      badge: "세관 반입 주의",
      items: [
        {
          name: "도심·둥강·시안루 쇼핑 거점 배치",
          zh: "柏威年(청니와차오) · 恒隆广场 · 西安路罗斯福 · 东港凯丹",
          sub: "중산광장 산책 후엔 파빌리온 몰(柏威年)과 헝룽광장, 서쪽 일정이나 비 오는 날은 시안루(루즈벨트·창싱), 숙소 앞 가벼운 마트는 둥강 카이단광장이 깔끔합니다."
        },
        {
          name: "⭕ 한국 반입 가능(가공 건어물·과자·러시아 초콜릿)",
          zh: "密封调味鱿鱼丝 · 干裙带菜/海带 · 俄罗斯巧克力(紫皮糖)",
          sub: "완전 밀봉·조리 가공된 오징어채(鱿鱼丝), 건조 미역·다시마·구운 김, 러시아 풍정거리 인기 기념품 알룐카/크로칸트 초콜릿(紫皮糖) 등은 상온 반입이 무난합니다."
        },
        {
          name: "❌ 한국 반입 금지·주의(생해삼·육류·생과일)",
          zh: "干海参/鲜活海鲜 · 牛肉干/红肠 · 生樱桃/苹果 · 鲅鱼馅冻饺子",
          sub: "대련 유명 특산품이라도 하얼빈식 붉은 소시지(红肠)·육포·냉동 삼치고기 만두, 생체리/생사과는 반입 금지! 건조 해삼(干海参)도 검역·원산지 제한이 까다로워 현지 시식용으로만 추천합니다."
        }
      ]
    }
  ];

  const dalianDictionary = [
    { cat: "sight", step: "Day 1 야경", ko: "성해광장 · 성해만대교", zh: "星海广场 · 星海湾大桥", py: "Xinghai Guangchang" },
    { cat: "sight", step: "Day 1 도심", ko: "중산광장 · 201번 전차", zh: "中山广场 · 201路电车", py: "Zhongshan Guangchang" },
    { cat: "sight", step: "Day 2 맑음", ko: "연화산 관경대", zh: "莲花山观景台", py: "Lianhuashan Guanjingtai" },
    { cat: "sight", step: "Day 2 해안", ko: "빈해로 · 어인부두", zh: "滨海路 · 渔人码头", py: "Binhailu · Yuren Matou" },
    { cat: "sight", step: "Day 2 실내", ko: "헤이스자오 · 성야해양세계", zh: "圣亚海洋世界 (黑石礁)", py: "Shengya Haiyang Shijie" },
    { cat: "sight", step: "해안 기암", ko: "금석탄 국가특구", zh: "金石滩国家旅游度假区", py: "Jinshitan" },
    { cat: "food", step: "미식 골목", ko: "중위안 야시장", zh: "中原小吃街", py: "Zhongyuan Xiaochijie" },
    { cat: "food", step: "시안루 먹방", ko: "창싱 해물시장 / 미식몰", zh: "长兴里小吃街 (西安路)", py: "Changxingli" },
    { cat: "shop", step: "도심 몰 1위", ko: "파빌리온 몰 (칭니와차오)", zh: "大连柏威年购物中心", py: "Baiweinian Gouwu Zhongxin" },
    { cat: "shop", step: "대형 럭셔리", ko: "대련 헝룽광장 (올림피아66)", zh: "大连恒隆广场", py: "Dalian Henglong Guangchang" },
    { cat: "shop", step: "시안루 몰", ko: "루즈벨트 광장 (시안루)", zh: "西安路罗斯福广场", py: "Luosifu Guangchang" },
    { cat: "shop", step: "숙소 앞 몰", ko: "둥강 카이단광장", zh: "大连凯丹广场", py: "Kaidan Guangchang" },
    { cat: "transport", step: "공항 관문", ko: "대련 저우수이쯔공항", zh: "大连周水子国际机场", py: "Dalian Zhoushuizi Jichang" },
    { cat: "transport", step: "베이스", ko: "둥강 비즈니스구 · 베니스수성", zh: "东港商务区 · 东方威尼斯水城", py: "Donggang Shangwuqu" }
  ];

  const dalian_route = {
    defaultCenter: [38.91, 121.62],
    defaultZoom: 12,
    mapHeight: 440,
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "core", label: "🏙️ 도심·둥강·성해", nodeIds: ["donggang", "city", "xinghai", "lianhuashan", "xianlu", "southcoast"] },
      { key: "all", label: "🗺️ 대련 전체" }
    ],
    nodes: dalianNodes,
    extraPois: dalianExtraPois,
    extraFoodsTitle: "대련(大连) 시그니처 해산물 & 길거리 미식",
    extraFoodsSub: "Dalian Local Food Culture & Specialties Guide",
    extraFoods: [
      {
        name: "삼선 삼치 만두 (鲅鱼水饺)",
        badge: "대련 대표 바다 물만두",
        memo: "신선한 삼치 살을 곱게 다져 부추·돼지고기와 빚은 큼직한 어즙 만두입니다. (냉동 만두는 육류 포함 시 한국 반입 불가)",
        visualId: "draw-food-dumpling"
      },
      {
        name: "대련 멘지 & 하이창라오판 (焖子 · 海肠捞饭)",
        badge: "로컬 향토 별미",
        memo: "바삭하게 지져 마늘·참깨 소스에 비비는 전분 묵 '멘지'와 오독한 개불 볶음을 밥에 올린 '하이창라오판'은 대련 필수 식사입니다.",
        visualId: "draw-food-menzi"
      },
      {
        name: "성게알 달걀찜 & 가리비 구이 (海胆蒸蛋)",
        badge: "제철 해산물 정찬",
        memo: "푸딩처럼 부드러운 계란찜 위에 달콤한 성게알을 올린 요리와 마늘·당면을 얹은 가리비 구이를 동항·어인부두 식당에서 즐기세요.",
        visualId: "draw-food-clams"
      },
      {
        name: "건조 미역/오징어 & 조개공예 감상 (贝雕)",
        badge: "기념품 · 비구매 공예",
        memo: "완전 밀봉된 건미역·조미 오징어채와 러시아 초콜릿은 가벼운 선물로 좋고, 201번 백년 전차와 대련 조개공예(贝雕)는 현지 감상으로 즐기세요.",
        visualId: "draw-food-bagbeer"
      }
    ],
    decks: dalianDecks,
    dictionary: dalianDictionary
  };

  const dalian = {
    ...dalian_route,
    mapTitle: "대련(大连) 3박 4일 실시간 인터렉티브 동선 지도",
    mapSubtitle: "Dalian Bays, 1909 Heritage Trams & Shopping Spots",
    dayRoutes: [
      ["airport", "city", "xinghai", "donggang"],
      ["southcoast", "laohutan", "city", "russian_st"],
      ["city", "jinshitan"],
      ["lianhuashan", "xianlu", "airport"]
    ],
    defaultRoute: ["airport", "city", "xinghai", "donggang"],
    defaultSummary: "Day 1: 공항 도착 → 성해광장 & 해상대교 야경 → 둥강 베니스 수성 운하 산책"
  };

  /* ------------------------------------------------------------------------
   * 3. SHANDONG: QINGDAO, YANTAI & JOINT PORTAL PACKS
   * ------------------------------------------------------------------------ */
  const qdNodes = {
    qd_station: {
      id: "qd_station", lat: 36.0644, lng: 120.3125, isHub: true,
      label: "칭다오역 (독일풍 고전역)", zh: "青岛站", py: "Qīngdǎo Zhàn",
      badge: "철도·구도심 관문",
      koDesc: "독일식 시계탑 양식으로 지어진 100년 역사의 칭다오역입니다. 잔교와 중산로 보행거리가 도보 5분 거리에 있어 구도심 여행 출발점으로 완벽합니다.",
      meta: "🚄 CRH 고속철 출발·도착 · 🚶 잔교 도보 5분",
      img: IMG.qd_station
    },
    qd_zhanqiao: {
      id: "qd_zhanqiao", lat: 36.0604, lng: 120.3189, isHub: false,
      label: "잔교(栈桥) · 회란각", zh: "青岛栈桥", py: "Qīngdǎo Zhànqiáo",
      badge: "칭다오 상징",
      koDesc: "칭다오 맥주 로고에도 등장하는 바다 위 팔각정 부두입니다. 바로 위 중산로(피차이위안/다바오다오) 골목과 성미카엘 성당으로 자연스럽게 이어집니다.",
      meta: "🎟️ 무료 · 일출·오전 산책 추천",
      img: IMG.qd_zhanqiao
    },
    qd_catholic: {
      id: "qd_catholic", lat: 36.0680, lng: 120.3198, isHub: false,
      label: "성미카엘 성당 · 다바오다오", zh: "青岛天主教堂 (圣弥厄尔教堂)", py: "Shèng Mí'è'ěr Jiàotáng",
      badge: "유럽풍 구도심 거리",
      koDesc: "1934년 고딕·로마네스크 양식으로 완공된 쌍탑 붉은 지붕 성당과 최근 힙한 카페·편집숍으로 재탄생한 '다바오다오(大鲍岛)' 리위안(里院) 골목입니다.",
      meta: "📷 웨딩·스냅 명소 · 다바오다오 도보 3분",
      img: IMG.qd_catholic
    },
    qd_xiaoyushan: {
      id: "qd_xiaoyushan", lat: 36.0620, lng: 120.3292, isHub: false,
      label: "소어산(小鱼山) · 신호산", zh: "小鱼山公园 · 信号山", py: "Xiǎoyúshān Gōngyuán",
      badge: "붉은 지붕 전망",
      koDesc: "가파르지 않은 10분 오르막 끝에 칭다오 구도심의 붉은 기와 지붕(红瓦绿树)과 잔교 해안을 한눈에 담는 1순위 전망 공원입니다.",
      meta: "🎟️ 무료 · 대학로(大学路) 인스타 벽과 인접",
      img: IMG.qd_xiaoyushan
    },
    qd_badaguan: {
      id: "qd_badaguan", lat: 36.0496, lng: 120.3474, isHub: false,
      label: "팔대관(八大关) · 화스러우", zh: "八大关风景区 · 花石楼", py: "Bādàguān",
      badge: "산책로 & 제2해수욕장",
      koDesc: "8대 만리장성 관문 이름을 딴 가로수길마다 20여 개국 양식의 별장이 자리해 있습니다. 남쪽 화스러우 돌성과 제2해수욕장 방파제가 산책 필수 코스입니다.",
      meta: "🍂 사계절 가로수길 · 제2해수욕장 직결",
      img: IMG.qd_badaguan
    },
    qd_beer: {
      id: "qd_beer", lat: 36.0825, lng: 120.3435, isHub: false,
      label: "칭다오 맥주박물관 · 등저우루", zh: "青岛啤酒博物馆 (登州路56号)", py: "Qīngdǎo Píjiǔ Bówùguǎn",
      badge: "A동 원장맥주 시음",
      koDesc: "1903년 독일식 붉은 벽돌 양조장 안에서 갓 뽑아낸 1공장 원장 맥주(原浆)와 순생(纯生)을 맛보고 등저우루 맥주거리로 이어지는 필수 코스입니다.",
      meta: "🍺 원장+순생+땅콩 포함 · 🛍️ 맥주 굿즈/초콜릿",
      img: IMG.qd_beer
    },
    qd_wusi: {
      id: "qd_wusi", lat: 36.0637, lng: 120.3812, isHub: false,
      label: "우쓰광장 · 올림픽요트센터", zh: "五四广场 · 奥帆中心", py: "Wǔsì Guǎngchǎng",
      badge: "현대 도심 라이트쇼",
      koDesc: "붉은 횃불 조형물 '5월의 바람' 너머 50여 개 고층 빌딩이 펼치는 야경 라이트쇼(계절별 19:30~21:00)와 완샹청·하이신 쇼핑몰이 모여 있는 신시가지 핵심입니다.",
      meta: "🌃 야간 조명쇼 · 🛍️ 완샹청/하이신광장 바로 옆",
      img: IMG.qd_wusi
    },
    qd_taidong: {
      id: "qd_taidong", lat: 36.0815, lng: 120.3625, isHub: false,
      label: "타이둥 보행거리 야시장", zh: "台东步行街夜市", py: "Táidōng Yèshì",
      badge: "로컬 야시장 & 봉지맥주",
      koDesc: "칭다오 최대 현지인 번화가로 꼬치·철판구이·망고 디저트·봉지 생맥주(袋装啤酒) 포장 노점이 밤늦도록 활기차게 이어집니다.",
      meta: "🍻 비닐봉지 생맥주 체험 · 🚇 2호선 타이둥역",
      img: IMG.qd_taidong
    },
    qd_laoshan: {
      id: "qd_laoshan", lat: 36.1408, lng: 120.6788, isHub: false,
      label: "라오산(崂山) 태청궁 · 양커우", zh: "崂山风景区 (太清宫 · 仰口)", py: "Láoshān Fēngjǐngqū",
      badge: "바다 위 도교 명산",
      koDesc: "중국 본토 해안에서 가장 높은 명산으로, 산과 바다가 겹치는 절벽 해안도로(환해로)와 태청궁 도교 사찰, 라오산 녹차 밭 풍경이 장관입니다.",
      meta: "🍵 라오산 녹차 원산지 · 🚕 디디 약 50~60분",
      img: IMG.qd_laoshan
    }
  };

  const ytNodes = {
    yt_station: {
      id: "yt_station", lat: 37.5458, lng: 121.3845, isHub: true,
      label: "옌타이역 (烟台站)", zh: "烟台站", py: "Yāntái Zhàn",
      badge: "해안 기차역",
      koDesc: "칭다오에서 고속철로 1시간 20분~40분이면 도착하는 도심 해안 역입니다. 옌타이산·차오양제·다웨청 쇼핑몰이 모두 도보·택시 10분 이내입니다.",
      meta: "🚄 칭다오↔옌타이 고속철 1h30m · 🚶 차오양제 인접",
      img: IMG.yt_station
    },
    yt_yantaishan: {
      id: "yt_yantaishan", lat: 37.5476, lng: 121.3992, isHub: false,
      label: "옌타이산 · 차오양제 조계지", zh: "烟台山 · 朝阳街", py: "Yāntáishān · Cháoyángjiē",
      badge: "등대 & 근대 영사관",
      koDesc: "삼면이 바다로 둘러싸인 옌타이산 등대 전망대와 1861년 개항 시절 영사관 건물이 들어선 차오양제(판다 조형물·카페거리)를 함께 걷습니다.",
      meta: "🎟️ 옌타이산 공원 무료(등대 소액) · ☕ 차오양제",
      img: IMG.yt_city
    },
    yt_changyu: {
      id: "yt_changyu", lat: 37.5442, lng: 121.3935, isHub: false,
      label: "장위(张裕) 와인박물관 · 지하 셀러", zh: "张裕酒文化博物馆 (大马路56号)", py: "Zhāngyù Jiǔwénhuà Bówùguǎn",
      badge: "1892년 100년 오크통",
      koDesc: "1892년 화교 장필사가 세운 중국 최초 와이너리입니다. 해수면 아래 위치한 100년 지하 오크통 저장고 투어와 브랜디·와인 시음이 포함됩니다.",
      meta: "🍷 백년 지하 오크통 셀러 · 미니어처 브랜디 선물",
      img: IMG.yt_changyu
    },
    yt_fisherman: {
      id: "yt_fisherman", lat: 37.4981, lng: 121.4585, isHub: false,
      label: "옌타이 어인부두 · 빈해광장", zh: "烟台海昌渔人码头", py: "Yāntái Yúrén Mǎtóu",
      badge: "해안 스카이라인 산책",
      koDesc: "황해를 향해 뻗은 유럽풍 붉은 지붕 반도와 바닷바람 산책길입니다. 저녁 옌타이 해산물 만찬 전 가벼운 해안 산책에 좋습니다.",
      meta: "🌊 황해 해안 보드워크 · 📷 선착장 야경",
      img: IMG.yt_city
    },
    yt_yangmadao: {
      id: "yt_yangmadao", lat: 37.4765, lng: 121.6225, isHub: false,
      label: "양마도 (养马岛 · 젤리바다)", zh: "养马岛风景区", py: "Yǎngmǎdǎo",
      badge: "동방의 몰디브 해안",
      koDesc: "진시황이 명마를 길렀다는 전설의 섬으로, 해수 색이 맑은 장다오 해안·천마광장을 전동 스쿠터나 자전거로 일주할 때 가장 빛납니다.",
      meta: "🛵 전기 스쿠터 1일 섬 일주 · 맑은 에메랄드빛 바다",
      img: IMG.yt_city
    },
    yt_penglai: {
      id: "yt_penglai", lat: 37.8266, lng: 120.7512, isHub: false,
      label: "펑라이각 (蓬莱阁 · 팔선과해)", zh: "蓬莱阁景区", py: "Péngláigé",
      badge: "중국 4대 명누각",
      koDesc: "신기루와 팔선(八仙) 전설이 깃든 단애산 절벽 위 도교 누각입니다. 발해와 황해의 물길이 갈라지는 황발해 분계선을 위에서 내려다봅니다.",
      meta: "🚗 옌타이역 약 1시간 10분 · 해무·절벽 조망",
      img: IMG.yt_penglai
    },
    yt_changdao: {
      id: "yt_changdao", lat: 37.9165, lng: 120.7352, isHub: false,
      label: "창다오 섬 (长岛 · 펑라이항 페리)", zh: "长岛 · 九丈崖/月牙湾", py: "Chángdǎo",
      badge: "여유 시 1박 섬 투어",
      koDesc: "펑라이항에서 배로 45분 건너가는 32개 섬 군도로 주장이야 해안 절벽과 월아만 자갈 해변이 절경입니다. (여권 지참 페리 탑승)",
      meta: "⛴️ 펑라이항 여객선 45분 · 🛂 여권 필수",
      img: IMG.yt_changdao
    },
    yt_airport: {
      id: "yt_airport", lat: 37.6572, lng: 120.9852, isHub: true,
      label: "옌타이 펑라이 국제공항", zh: "烟台蓬莱国际机场", py: "Yāntái Pénglái Jīchǎng",
      badge: "옌타이 입·출국",
      koDesc: "인천↔옌타이 직항 노선이 활발한 펑라이 국제공항입니다. 시내(즈푸/옌타이역)까지 리무진/차량 50분, 펑라이각과는 40분 거리입니다.",
      meta: "✈️ 인천 직항 1시간 15분 · 공항버스/디디 50분",
      img: IMG.yt_airport
    }
  };

  const qdExtraPois = [
    {
      id: "qd_yingkou", kind: "food", lat: 36.0772, lng: 120.3635,
      label: "잉커우루 해산물 시장 (맥주 가공식당)", zh: "营口路农贸市场 (啤酒屋)", py: "Yíngkǒulù Hǎixiān Shìchǎng",
      badge: "🍲 칭다오 가성비 해산물",
      koDesc: "싱싱한 바지락(蛤蜊)·가리비·갯가재·대게를 시장에서 1차로 산 뒤, 골목 '비어하우스(啤酒屋)'에 가공비(10~20위안)를 내고 바로 볶아 봉지 원장맥주와 즐기는 칭다오 정석 코스입니다.",
      meta: "🦀 시장 구입 → 골목 비어하우스 찜·볶음 · 타이둥 인접",
      img: IMG.qd_taidong
    },
    {
      id: "qd_goldbeach", kind: "sight", lat: 35.9554, lng: 120.2375,
      label: "황다오 진사탄 (아시아 1급 모래해변)", zh: "青岛金沙滩", py: "Qīngdǎo Jīnshātān",
      badge: "★ 황금 모래 해변",
      koDesc: "해저터널을 지나 닿는 황다오의 광활한 금빛 모래 해변으로 매년 여름 칭다오 국제 맥주 축제의 메인 회장이 열리는 곳입니다.",
      meta: "🚌 해저터널 25분 · 여름 맥주축제 주무대",
      img: IMG.qd_wusi
    },
    {
      id: "qd_mixc", kind: "shop", lat: 36.0668, lng: 120.3768,
      label: "칭다오 완샹청 (青岛万象城)", zh: "青岛万象城 (山东路6号)", py: "Qīngdǎo Wànxiàngchéng",
      badge: "🛍️ 산둥 초대형 몰 (30만㎡)",
      koDesc: "우쓰광장 바로 뒤 30만㎡급 초대형 랜드마크 몰(지하철 2·3호선 우쓰광장역 직결)입니다. 아이스링크·대형 마트·라오산 녹차 브랜드·인기 식당가가 한 건물에 집결해 있습니다.",
      meta: "🚇 우쓰광장역 직결 · 🛒 마트·식당가·우천 시 최고",
      img: IMG.qd_wusi
    },
    {
      id: "qd_hisense", kind: "shop", lat: 36.0615, lng: 120.3885,
      label: "하이신광장 (海信广场 · 오션뷰 몰)", zh: "青岛海信广场 (澳门路117号)", py: "Qīngdǎo Hǎixìn Guǎngchǎng",
      badge: "🛍️ 올림픽요트센터 옆 럭셔리",
      koDesc: "올림픽요트센터 마리나 바로 옆에 붙어 있는 하이엔드 백화점입니다. 5층 스카이 가든과 바다 전망 카페에서 요트 정박지 노을을 감상할 수 있습니다.",
      meta: "⛵ 요트센터 직결 · 5F 바다 전망 카페",
      img: IMG.qd_wusi
    },
    {
      id: "qd_taidong_shop", kind: "shop", lat: 36.0828, lng: 120.3652,
      label: "타이둥 완다·리커지 (가성비 간식 쇼핑)", zh: "台东利群 · 万达广场", py: "Táidōng Lìqún",
      badge: "🛍️ 황페이훙·라오산차 마트",
      koDesc: "타이둥 야시장 바로 앞 리췬(利群) 마트·완다광장에서 황페이훙 마라 땅콩, 칭다오 맥주 과자, 라오산 녹차를 현지 마트 가격으로 편하게 살 수 있습니다.",
      meta: "🎁 황페이훙 땅콩·라오산 녹차 소포장",
      img: IMG.qd_taidong
    }
  ];

  const ytExtraPois = [
    {
      id: "yt_suochengli", kind: "sight", lat: 37.5425, lng: 121.3910,
      label: "쒀청리 (所城里 · 600년 고성 골목)", zh: "所城里历史文化街区", py: "Suǒchénglǐ",
      badge: "★ 명나라 성곽 & 공예",
      koDesc: "명나라 1398년 왜구 방어를 위해 세운 성곽 마을로 옌타이 종이오리기(烟台剪纸) 공방, 전통 찻집, 옛 사합원이 차오양제 남쪽에 이어져 있습니다.",
      meta: "✂️ 옌타이 전지(종이오리기) 감상 · 차오양제 인접",
      img: IMG.yt_city
    },
    {
      id: "yt_joycity", kind: "shop", lat: 37.5450, lng: 121.3802,
      label: "옌타이 다웨청 (烟台大悦城 · 15만㎡)", zh: "烟台大悦城 (海港路)", py: "Yāntái Dàyuèchéng",
      badge: "🛍️ 옌타이역 앞 바다뷰 몰",
      koDesc: "옌타이역과 해변 바로 앞에 자리한 15만㎡ 대표 종합 쇼핑몰입니다. 바다를 보며 식사하기 좋은 루프탑 식당가, 마트, 디저트가 한곳에 모여 있습니다.",
      meta: "🚶 옌타이역 도보 8분 · 🛒 해변 앞 식사·마트",
      img: IMG.yt_station
    },
    {
      id: "yt_chaoyang_wine", kind: "shop", lat: 37.5468, lng: 121.3978,
      label: "차오양제(朝阳街) 장위 직영/카페", zh: "朝阳街 · 张裕红酒体验店", py: "Cháoyángjiē",
      badge: "🛍️ 와인·브랜디·기념품 거리",
      koDesc: "장위 박물관과 옌타이산을 잇는 보행거리로 장위 와인·브랜디 미니어처와 로즈와인, 엽서·카페 굿즈를 가볍게 고르기 좋습니다.",
      meta: "🍷 장위 미니어처 브랜디 · 📷 자이언트 판다",
      img: IMG.yt_changyu
    }
  ];

  const shandongDecks = [
    {
      title: "산둥 루차이(鲁菜) 해산물 식문화 · 비구매 전통 감상",
      badge: "칭다오 · 옌타이 공통",
      items: [
        {
          name: "산둥식 조개·개불 & '봉지 원장맥주' 문화",
          zh: "辣炒蛤蜊 · 海肠捞饭 · 袋装原浆啤酒 · 蓬莱小面",
          sub: "칭다오의 매운 바지락 볶음(라차오가라)과 비닐봉지에 담아 빨대 꽂아 마시는 살균 전 원장 생맥주(유통기한 24시간·당일 소비!), 옌타이의 작은 생선 육수 국수 '펑라이 샤오몐'과 개불 덮밥이 핵심입니다."
        },
        {
          name: "구매 없이 감상할 산둥 건축·도교·전통 공예",
          zh: "红瓦绿树德式建筑 · 崂山道教文化 · 烟台剪纸 · 胶东大饽饽",
          sub: "소어산에서 보는 '붉은 기와·초록 나무' 독일 조계지 건축군, 라오산 태청궁과 펑라이각 도교 누각, 쒀청리에서 구경하는 붉은 종이공예 '옌타이 젠즈(剪纸)', 찜통에 꽃·복숭아 모양으로 찐 '자오둥 다보보'는 현지 문화 감상 포인트입니다."
        },
        {
          name: "100년 장위(张裕) 와인 & 옌타이 과일·전분 간식",
          zh: "张裕白兰地 · 烟台苹果 · 大樱桃 · 焖子",
          sub: "옌타이 앞바다 해풍을 맞고 자란 달콤한 옌타이 사과/체리(현지 섭취!), 철판 전분 묵 '멘지', 장위 지하 100년 오크통 저장고 시음(케야 브랜디·귀빈 아이스와인)을 함께 즐기세요."
        }
      ]
    },
    {
      title: "산둥 핵심 쇼핑 거점 & 한국 귀국 검역 기준",
      badge: "세관 반입 주의",
      items: [
        {
          name: "칭다오·옌타이 동선 연계 쇼핑 거점",
          zh: "青岛万象城 · 海信广场 · 台东利群 / 烟台大悦城 · 朝阳街",
          sub: "칭다오는 우쓰광장 옆 30만㎡ 완샹청·하이신광장·타이둥 리췬 마트가, 옌타이는 역 앞 바다뷰 다웨청(大悦城)·차오양제 장위 숍이 별도 이동 없이 들르기 좋습니다."
        },
        {
          name: "⭕ 한국 반입 가능(차·과자·면세 한도 내 주류)",
          zh: "崂山绿茶 · 黄飞红麻辣花生 · 啤酒巧克力 · 张裕葡萄酒(면세 2L)",
          sub: "북방에서 가장 늦게 자라 잎이 두껍고 구수한 '라오산 녹차', 칭다오 황페이훙 매운 땅콩, 맥주박물관 굿즈/초콜릿은 가벼운 선물로 최고! 장위 와인·브랜디는 위탁수하물 & 한국 입국 면세 한도(합산 2리터·미화 400달러 이하) 내 지참 가능합니다."
        },
        {
          name: "❌ 한국 반입 불가(생과일·육류 가공품·생해산물)",
          zh: "烟台鲜苹果/大樱桃 · 肉脯/香肠 · 鲜活蛤蜊/生海参",
          sub: "유명한 옌타이 생사과·대앵두(체리)·래양 배 등 모든 생과일은 식물검역상 반입 금지! 고기 육포·소시지(유류/육류), 생바지락·생해삼 등 신선 해산물도 현지에서만 맛보고 귀국 짐에는 넣지 마세요."
        }
      ]
    }
  ];

  const qingdaoDict = [
    { cat: "sight", step: "Day 1 구도심", ko: "잔교 · 성미카엘 성당", zh: "栈桥 · 圣弥厄尔教堂", py: "Zhanqiao · Shengmi'er" },
    { cat: "sight", step: "Day 1 전망", ko: "소어산 · 팔대관 화스러우", zh: "小鱼山 · 八大关花石楼", py: "Xiaoyushan · Badaguan" },
    { cat: "sight", step: "Day 2 맥주", ko: "칭다오 맥주박물관", zh: "青岛啤酒博物馆 (登州路56号)", py: "Qingdao Pijiu Bowuguan" },
    { cat: "sight", step: "Day 2 야경", ko: "우쓰광장 · 올림픽요트센터", zh: "五四广场 · 奥帆中心", py: "Wusi Guangchang" },
    { cat: "sight", step: "Day 3 명산", ko: "라오산 태청궁", zh: "崂山太清宫", py: "Laoshan Taiqinggong" },
    { cat: "food", step: "해산물", ko: "잉커우루 시장 (비어하우스)", zh: "营口路海鲜市场", py: "Yingkoulu Shichang" },
    { cat: "food", step: "야시장", ko: "타이둥 보행거리 야시장", zh: "台东步行街夜市", py: "Taidong Yeshi" },
    { cat: "shop", step: "초대형 몰", ko: "칭다오 완샹청 (산둥로 6호)", zh: "青岛万象城", py: "Qingdao Wanxiangcheng" },
    { cat: "shop", step: "럭셔리 몰", ko: "칭다오 하이신광장", zh: "青岛海信广场", py: "Qingdao Haixin Guangchang" },
    { cat: "shop", step: "마트 쇼핑", ko: "타이둥 리췬/완다 (황페이훙)", zh: "台东利群广场", py: "Taidong Liqun" },
    { cat: "transport", step: "기차역", ko: "칭다오역 (구도심)", zh: "青岛站", py: "Qingdao Zhan" }
  ];

  const yantaiDict = [
    { cat: "sight", step: "근대 산책", ko: "옌타이산 · 차오양제", zh: "烟台山 · 朝阳街", py: "Yantaishan · Chaoyangjie" },
    { cat: "sight", step: "와인 투어", ko: "장위 와인박물관", zh: "张裕酒文化博物馆 (大马路56号)", py: "Zhangyu Jiuwenhua Bowuguan" },
    { cat: "sight", step: "섬 일주", ko: "양마도 풍경구", zh: "养马岛风景区", py: "Yangmadao" },
    { cat: "sight", step: "누각 명소", ko: "펑라이각 (팔선과해)", zh: "蓬莱阁景区", py: "Penglaige" },
    { cat: "sight", step: "페리 섬", ko: "창다오 (구장애/월아만)", zh: "长岛 · 九丈崖", py: "Changdao" },
    { cat: "food", step: "고성 공예", ko: "쒀청리 (종이오리기/간식)", zh: "所城里历史文化街区", py: "Suochengli" },
    { cat: "shop", step: "대표 몰", ko: "옌타이 다웨청 (15만㎡)", zh: "烟台大悦城", py: "Yantai Dayuecheng" },
    { cat: "shop", step: "와인 숍", ko: "차오양제 장위 체험숍", zh: "朝阳街张裕红酒体验店", py: "Chaoyangjie" },
    { cat: "transport", step: "공항·기차", ko: "옌타이역 / 펑라이공항", zh: "烟台站 / 烟台蓬莱国际机场", py: "Yantai Zhan / Penglai Jichang" }
  ];

  const sandong_qingdao = {
    mapTitle: "칭다오(青岛) 실시간 인터렉티브 동선 지도",
    mapSubtitle: "Qingdao Old Town, Beer Museum & Laoshan Coastline Map",
    defaultCenter: [36.068, 120.345],
    defaultZoom: 12,
    mapHeight: 450,
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "city", label: "🏰 구도심·신시가지", nodeIds: ["qd_station", "qd_zhanqiao", "qd_catholic", "qd_xiaoyushan", "qd_badaguan", "qd_beer", "qd_wusi", "qd_taidong"] },
      { key: "all", label: "🗺️ 칭다오·라오산 전체" }
    ],
    nodes: qdNodes,
    extraPois: qdExtraPois,
    dayRoutes: [
      ["qd_station", "qd_zhanqiao", "qd_catholic", "qd_xiaoyushan", "qd_badaguan"],
      ["qd_beer", "qd_taidong", "qd_wusi"],
      ["qd_wusi", "qd_laoshan"]
    ],
    daySummaries: [
      "Day 1: 칭다오역·잔교 → 성미카엘 성당 → 소어산 붉은지붕 뷰 → 팔대관 산책",
      "Day 2: 칭다오 맥주박물관 시음 → 타이둥 야시장·봉지맥주 → 우쓰광장 야경·완샹청",
      "Day 3+: 해안도로 드라이브 → 라오산 태청궁 & 양커우 (라오산 녹차 원산지)"
    ],
    defaultRoute: ["qd_station", "qd_zhanqiao", "qd_catholic", "qd_xiaoyushan", "qd_badaguan"],
    defaultSummary: "Day 1: 칭다오역·잔교 → 성미카엘 성당 → 소어산 붉은지붕 뷰 → 팔대관 산책",
    decks: shandongDecks,
    dictionary: qingdaoDict,
    dictFilters: [
      { key: "all", label: `전체 보기 (${qingdaoDict.length})` },
      { key: "sight", label: "명소·해안" },
      { key: "food", label: "해산물·야시장" },
      { key: "shop", label: "쇼핑·기념품" },
      { key: "transport", label: "기차역" }
    ]
  };

  const sandong_yantai = {
    mapTitle: "옌타이(烟台) · 펑라이 실시간 인터렉티브 동선 지도",
    mapSubtitle: "Yantai Coast, Changyu Wine Cellars & Penglai Island Map",
    defaultCenter: [37.545, 121.41],
    defaultZoom: 11,
    mapHeight: 450,
    isDashedSegment(a, b) {
      return (a === "yt_penglai" && b === "yt_changdao") || (a === "yt_changdao" && b === "yt_penglai");
    },
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "city", label: "🍷 옌타이 시내·어인부두", nodeIds: ["yt_station", "yt_yantaishan", "yt_changyu", "yt_fisherman", "yt_yangmadao"] },
      { key: "all", label: "🗺️ 펑라이·창다오 포함 전체" }
    ],
    nodes: ytNodes,
    extraPois: ytExtraPois,
    dayRoutes: [
      ["yt_station", "yt_yantaishan", "yt_changyu", "yt_fisherman"],
      ["yt_station", "yt_yangmadao"],
      ["yt_penglai", "yt_fisherman"],
      ["yt_penglai", "yt_changdao", "yt_airport"]
    ],
    daySummaries: [
      "Day 1: 옌타이산 등대·차오양제 조계지 → 장위 100년 지하 셀러 → 어인부두 노을",
      "Day 2: 푸른 해안을 달리는 양마도 스쿠터 일주",
      "Day 3+: 신선의 누각 펑라이각 단애산 절벽 조망",
      "Day 4+: 펑라이항 페리 → 창다오 주장이야 1박 섬 모험 (여권 필수)"
    ],
    defaultRoute: ["yt_station", "yt_yantaishan", "yt_changyu", "yt_fisherman"],
    defaultSummary: "Day 1: 옌타이산 등대·차오양제 조계지 → 장위 100년 지하 셀러 → 어인부두 노을",
    decks: shandongDecks,
    dictionary: yantaiDict,
    dictFilters: [
      { key: "all", label: `전체 보기 (${yantaiDict.length})` },
      { key: "sight", label: "명소·섬" },
      { key: "food", label: "공예·간식" },
      { key: "shop", label: "쇼핑·와인" },
      { key: "transport", label: "공항·역" }
    ]
  };

  const jointNodes = { ...qdNodes, ...ytNodes };
  const jointExtraPois = [...qdExtraPois, ...ytExtraPois];
  const jointDict = [...qingdaoDict, ...yantaiDict];
  const joint = {
    mapTitle: "칭다오 ↔ 옌타이 5박 6일 고속철 연계 동선 지도",
    mapSubtitle: "Qingdao & Yantai Cross-Shandong HSR Interactive Map",
    defaultCenter: [36.8, 120.85],
    defaultZoom: 8,
    mapHeight: 470,
    isDashedSegment(a, b) {
      return (a === "qd_station" && b === "yt_station") || (a === "yt_station" && b === "qd_station")
        || (a === "yt_penglai" && b === "yt_changdao") || (a === "yt_changdao" && b === "yt_penglai");
    },
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "qd", label: "🌊 칭다오 집중", nodeIds: Object.keys(qdNodes) },
      { key: "yt", label: "🍷 옌타이·펑라이", nodeIds: Object.keys(ytNodes) },
      { key: "all", label: "🗺️ 산둥 전체" }
    ],
    nodes: jointNodes,
    extraPois: jointExtraPois,
    dayRoutes: [
      ["qd_station", "qd_wusi"],
      ["qd_zhanqiao", "qd_catholic", "qd_beer", "qd_xiaoyushan", "qd_taidong"],
      ["qd_laoshan"],
      ["qd_wusi", "qd_station", "yt_station", "yt_yantaishan"],
      ["yt_changyu", "yt_penglai", "yt_fisherman"],
      ["yt_yantaishan", "yt_airport"]
    ],
    daySummaries: [
      "Day 1 (칭다오): 도심 호텔 체크인 → 우쓰광장 야경·라이트쇼 & 바지락 볶음",
      "Day 2 (칭다오): 잔교·성당 → 맥주박물관 → 소어산 → 타이둥 야시장",
      "Day 3 (칭다오): 라오산 해안 태청궁·양커우 투어 & 해산물 만찬",
      "Day 4 (이동일): 완샹청 쇼핑/점심 → 칭다오역 🚄 고속철(1h30m) → 옌타이역 & 야경",
      "Day 5 (옌타이): 장위 와인 시음 → 펑라이각 절벽 조망 → 어인부두 해산물",
      "Day 6 (귀국): 다웨청/차오양제 기념품 정리 → 옌타이 펑라이공항 출국"
    ],
    defaultRoute: ["qd_station", "qd_wusi"],
    defaultSummary: "Day 1 (칭다오): 도심 호텔 체크인 → 우쓰광장 야경·라이트쇼 & 바지락 볶음",
    decks: shandongDecks,
    dictionary: jointDict
  };

  /* ------------------------------------------------------------------------
   * 4. GUANGZHOU & FOSHAN PACK
   * ------------------------------------------------------------------------ */
  const guangzhouDict = [
    { cat: "sight", step: "Day 1 근대", ko: "사면도 (샤몐다오)", zh: "沙面岛", py: "Shamian Dao" },
    { cat: "sight", step: "Day 1·3 상권", ko: "베이징로 보행거리", zh: "北京路步行街", py: "Beijinglu Buxingjie" },
    { cat: "sight", step: "Day 2 포산", ko: "포산 서초산 · 포산 조묘", zh: "佛山西樵山 · 佛山祖庙", py: "Foshan Xiqiaoshan · Zumiao" },
    { cat: "sight", step: "Day 3 고건축", ko: "진가사 (천자츠) · 육용사", zh: "陈家祠 · 六榕寺 · 光孝寺", py: "Chenjiaci · Liurongsi" },
    { cat: "sight", step: "Day 3 야경", ko: "화청광장 · 광저우타워", zh: "花城广场 · 广州塔", py: "Huacheng Guangchang · Guangzhou Ta" },
    { cat: "sight", step: "Day 4 감성", ko: "영경방 (용칭팡 · 리완)", zh: "永庆坊", py: "Yongqingfang" },
    { cat: "food", step: "미식 노포", ko: "상하구 보행거리 · 청평시장", zh: "上下九步行街 · 清平市场", py: "Shangxiajiu · Qingping" },
    { cat: "shop", step: "하이엔드 몰", ko: "광저우 타이구후이 · K11", zh: "广州太古汇 · 广州K11", py: "Taikoo Hui · K11" },
    { cat: "shop", step: "톈허 쇼핑", ko: "톈환광장 · 정자광장", zh: "天环广场 · 正佳广场", py: "Parc Central · Grandview" },
    { cat: "shop", step: "월병·과자", ko: "광저우주자 리커푸 / 도향촌", zh: "广州酒家利口福 · 莲香楼", py: "Likoufu · Lianxianglou" },
    { cat: "transport", step: "공항 관문", ko: "광저우 바이윈국제공항", zh: "广州白云国际机场", py: "Guangzhou Baiyun Jichang" }
  ];

  const guangzhou = {
    mapTitle: "광저우(广州) · 포산 3박 4일 실시간 인터렉티브 동선 지도",
    mapSubtitle: "Guangzhou Canton Heritage, Pearl River & Foshan Map",
    defaultCenter: [23.125, 113.275],
    defaultZoom: 12,
    mapHeight: 460,
    isDashedSegment(a, b) {
      return (a === "gz_beijinglu" && b === "fs_xiqiao") || (a === "fs_xiqiao" && b === "gz_beijinglu");
    },
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "gz", label: "🏙️ 광저우 도심", nodeIds: ["gz_shamian", "gz_beijinglu", "gz_chenclan", "gz_guangxiao", "gz_cathedral", "gz_huacheng", "gz_tower", "gz_yongqing", "gz_qingping"] },
      { key: "foshan", label: "🥋 포산(佛山) 서초산·조묘", nodeIds: ["gz_beijinglu", "fs_xiqiao", "fs_zumiao"] },
      { key: "all", label: "🗺️ 광저우·포산 전체" }
    ],
    nodes: {
      gz_airport: {
        id: "gz_airport", lat: 23.3924, lng: 113.2988, isHub: true,
        label: "광저우 바이윈국제공항", zh: "广州白云国际机场", py: "Guǎngzhōu Báiyún Jīchǎng",
        badge: "입·출국 공항",
        koDesc: "지하철 3호선(북연장선)으로 광저우 시내(톈허·주강신성·구도심)까지 약 45~55분 만에 연결됩니다.",
        meta: "🚇 3호선 시내 직결 · T1/T2 터미널 구분 확인",
        img: IMG.gz_airport
      },
      gz_shamian: {
        id: "gz_shamian", lat: 23.1095, lng: 113.2415, isHub: false,
        label: "사면도 (샤몐다오 조계지)", zh: "沙面岛", py: "Shāmiàndǎo",
        badge: "유럽풍 반얀나무 섬",
        koDesc: "주강 지류 위의 작은 인공섬에 150여 채의 유럽풍 근대 영사관과 거대한 반얀나무가 조용히 어우러져 있어 첫날 가벼운 워밍업 산책에 완벽합니다.",
        meta: "🚇 1·6호선 황샤역 · 조용한 치러우·카페 산책",
        img: IMG.gz_shamian
      },
      gz_beijinglu: {
        id: "gz_beijinglu", lat: 23.1246, lng: 113.2688, isHub: true,
        label: "베이징로 보행거리 · 대불사", zh: "北京路步行街 · 大佛寺", py: "Běijīnglù · Dàfósì",
        badge: "구도심 숙소·쇼핑 중심",
        koDesc: "바닥 유리 아래 송·원·명나라 천년 옛 도로가 보존된 번화가입니다. 밤에 황금빛 조명이 켜지는 대불사 야경과 디저트·식당가가 도보권입니다.",
        meta: "🚇 공위엔첸/베이징루역 · 🌙 대불사 야경 필수",
        img: IMG.gz_shangxiajiu
      },
      fs_xiqiao: {
        id: "fs_xiqiao", lat: 22.9312, lng: 112.9718, isHub: false,
        label: "포산 서초산 (거대 관음상)", zh: "佛山西樵山风景名胜区", py: "Fóshān Xīqiáoshān",
        badge: "광둥 4대 명산",
        koDesc: "광저우 서남쪽 포산의 화산 지형 명산으로, 산 정상 61.9m 청동 남해관음상이 압도적입니다. 셔틀버스로 정상까지 편하게 오를 수 있습니다.",
        meta: "🚇 2호선 난푸 → 포산 디디 30분 · 🚌 산내 셔틀",
        img: IMG.fs_xiqiao
      },
      fs_zumiao: {
        id: "fs_zumiao", lat: 23.0308, lng: 113.1128, isHub: false,
        label: "포산 조묘 · 링난천지", zh: "佛山祖庙 · 岭南天地", py: "Fóshān Zǔmiào",
        badge: "무술(황비홍/엽문) & 사자춤",
        koDesc: "남파 무술의 성지로 황비홍·엽문 기념관과 하루 2~3회 무료 남사자춤(醒狮) 공연, 바로 옆 레트로 문화거리 링난천지까지 함께 즐깁니다.",
        meta: "🚇 광포선 조묘역 직결 · 🦁 사자춤 시간표 체크",
        img: IMG.fs_zumiao
      },
      gz_chenclan: {
        id: "gz_chenclan", lat: 23.1257, lng: 113.2454, isHub: false,
        label: "진가사 (천자츠 · 광둥 공예 보고)", zh: "陈家祠 (广东民间工艺博物馆)", py: "Chénjiācí",
        badge: "링난 건축 예술 1순위",
        koDesc: "청나라 말 진씨 일가가 세운 사당으로 지붕의 다채로운 도자기 조각(灰塑·陶塑)과 목조·벽돌 조각이 광둥 공예의 정수를 보여줍니다. (사전 예약 권장)",
        meta: "🚇 1·8호선 천자츠역 · 🎟️ 약 10위안(위챗 사전예약)",
        img: IMG.gz_chenclan
      },
      gz_guangxiao: {
        id: "gz_guangxiao", lat: 23.1292, lng: 113.2582, isHub: false,
        label: "광효사 · 육용사 화탑", zh: "光孝寺 · 六榕寺", py: "Guāngxiàosì · Liùróngsì",
        badge: "고대 불교 사찰",
        koDesc: "육조 혜능 대사가 머리를 깎고 설법을 펼친 선종의 발상지 광효사와, 도심 한가운데 우뚝 솟은 송나라 9층 목탑 육용사가 도보 8분 거리로 이어집니다.",
        meta: "🚇 1호선 시먼커우역 · 🏯 도심 고찰 투어",
        img: IMG.gz_guangxiao
      },
      gz_cathedral: {
        id: "gz_cathedral", lat: 23.1145, lng: 113.2598, isHub: false,
        label: "석실 성심대성당 (화강암 고딕)", zh: "石室圣心大教堂", py: "Shíshì Shèngxīn Dàjiàotáng",
        badge: "아시아 유일 전석조 고딕",
        koDesc: "벽돌과 나무 없이 화강암 블록만으로 25년에 걸쳐 세운 웅장한 쌍탑 고딕 대성당입니다. (월요일 휴관 여부 체크)",
        meta: "🚇 6호선 이더루역 · ⛪ 월·화 내부 개방일 확인",
        img: IMG.gz_cathedral
      },
      gz_huacheng: {
        id: "gz_huacheng", lat: 23.1190, lng: 113.3242, isHub: false,
        label: "화청광장 (주강신성 CBD)", zh: "花城广场", py: "Huāchéng Guǎngchǎng",
        badge: "야경 메인 광장",
        koDesc: "동서 타워(CTF·IFC), 광저우 대극원(자하 하디드), 광둥성 박물관이 둘러싼 거대한 공중 공원 광장입니다. 정면 강 건너 광저우타워가 펼쳐집니다.",
        meta: "🚇 APM선 화청다다오/대극원역 · 📷 무료 타워 정면뷰",
        img: IMG.gz_huacheng
      },
      gz_tower: {
        id: "gz_tower", lat: 23.1065, lng: 113.3245, isHub: false,
        label: "광저우타워 · 주강 나이트크루즈", zh: "广州塔 · 珠江夜游", py: "Guǎngzhōu Tǎ · Zhūjiāng Yèyóu",
        badge: "소만요(小蛮腰) 야경",
        koDesc: "허리가 잘록한 600m 랜드마크 타워 전망과 천쯔(天字)/대사두(大沙头) 선착장에서 출발하는 70분 주강 유람선 야경입니다.",
        meta: "⛴️ 2층 갑판 좌석 추천 · 🚇 3호선 광저우타워역",
        img: IMG.gz_tower
      },
      gz_yongqing: {
        id: "gz_yongqing", lat: 23.1165, lng: 113.2378, isHub: false,
        label: "영경방 · 월극예술박물관", zh: "永庆坊 · 粤剧艺术博物馆", py: "Yǒngqìngfāng",
        badge: "달다리 야경 & 전통 거리",
        koDesc: "옛 서관(西关) 치러우 골목과 이소룡 조상 집, 물 위에 다리가 달처럼 비치는 월극예술박물관의 달다리(月亮桥)가 유명한 핫플레이스입니다.",
        meta: "🚇 1호선 창서우루역 · 📷 월극박물관 무료 예약",
        img: IMG.gz_yongqing
      },
      gz_qingping: {
        id: "gz_qingping", lat: 23.1112, lng: 113.2448, isHub: false,
        label: "청평 전통 한약시장", zh: "清平中药材市场", py: "Qīngpíng Shìchǎng",
        badge: "전통 시장 문화 구경",
        koDesc: "사면도 바로 북쪽에 자리한 화남 최대 약재·건어물 전통 시장입니다. 동물성·희귀 한약재는 검역·CITES 문제로 사지 않고 독특한 시장 풍경만 구경합니다.",
        meta: "👀 구경 전용 · 동물성·뿌리 한약재 한국 반입 금지",
        img: IMG.gz_shamian
      }
    },
    extraPois: [
      {
        id: "gz_yuexiu", kind: "sight", lat: 23.1396, lng: 113.2665,
        label: "월수공원 · 오양석상 & 진해루", zh: "越秀公园 · 五羊石像", py: "Yuèxiù Gōngyuán",
        badge: "★ 광저우 건국 설화",
        koDesc: "광저우의 별명 '양성(羊城)'이 유래한 다섯 마리 염소 석상과 명나라 성벽, 진해루가 있는 도심 최대 공원입니다.",
        meta: "🚇 2호선 위에시우궁위안역 · 🎟️ 무료",
        img: IMG.gz_yuexiu
      },
      {
        id: "gz_museum", kind: "sight", lat: 23.1152, lng: 113.3264,
        label: "광둥성 박물관 (广东省博物馆)", zh: "广东省博物馆", py: "Guǎngdōngshěng Bówùguǎn",
        badge: "★ 해상실크로드·단저우 유물",
        koDesc: "래커 상자 모양의 현대 건축 안에 남해 1호 침몰선 도자기와 광둥 사자춤·공예 전시가 알차며, 2층 카페에서 공원 뷰로 쉬기 좋습니다.",
        meta: "🎟️ 무료(위챗 예약) · 화청광장 바로 앞",
        img: IMG.gz_museum
      },
      {
        id: "gz_dongshankou", kind: "sight", lat: 23.1235, lng: 113.2932,
        label: "둥산커우 (붉은 벽돌 근대 별장 카페촌)", zh: "东山口", py: "Dōngshānkǒu",
        badge: "★ 로컬 힙스터 골목",
        koDesc: "1920~30년대 화교들이 지은 붉은 벽돌 양옥(东山小洋楼)을 개조한 감각적인 카페와 스트리트 브랜드 편집숍 거리입니다.",
        meta: "🚇 1·6호선 둥산커우역 · ☕ 빈티지 카페 골목",
        img: IMG.gz_yongqing
      },
      {
        id: "gz_shangxiajiu", kind: "food", lat: 23.1162, lng: 113.2495,
        label: "상하구 보행거리 (남신 솽피나이·노포)", zh: "上下九步行街 · 南信双皮奶", py: "Shàngxiàjiǔ",
        badge: "🍲 광둥 디저트 & 치러우",
        koDesc: "아치형 치러우 회랑 아래 달콤한 우유 푸딩 '솽피나이(双皮奶)', 어묵면, 정통 광둥식 고기구이 노포들이 늘어선 먹거리 천국입니다.",
        meta: "🍮 솽피나이 · 치러우 회랑이라 비 와도 산책 가능",
        img: IMG.gz_shangxiajiu
      },
      {
        id: "gz_taikoohui", kind: "shop", lat: 23.1335, lng: 113.3324,
        label: "광저우 타이구후이 (太古汇 · 13.8만㎡)", zh: "广州太古汇", py: "Guǎngzhōu Tàigǔhuì",
        badge: "🛍️ 화남 최고급 랜드마크",
        koDesc: "자하 하디드 곡선 로비, Olé 고급 마트, Fangsuo(方所) 서점·라이프스타일 숍과 하이엔드 브랜드가 집결한 광저우 대표 럭셔리 몰입니다.",
        meta: "🚇 3호선 스파이차오역 직결 · 📚 지하1층 팡수오 서점 필수",
        img: IMG.gz_huacheng
      },
      {
        id: "gz_parccentral", kind: "shop", lat: 23.1318, lng: 113.3238,
        label: "톈환광장 (Parc Central · 톈허 CBD)", zh: "天环广场 Parc Central", py: "Tiānhuán Guǎngchǎng",
        badge: "🛍️ 야외 정원+지하 복합몰",
        koDesc: "물고기 모양 유리 캐노피 아래 Apple 직영점과 인기 밀크티(헤이티/차지), 트렌디한 뷰티·패션 매장이 모인 톈허 한복판 스팟입니다.",
        meta: "🚇 APM/1·3호선 티위시루역 · 🥤 인기 티·디저트 집결",
        img: IMG.gz_huacheng
      },
      {
        id: "gz_k11", kind: "shop", lat: 23.1182, lng: 113.3268,
        label: "광저우 K11 아트몰 (화청광장 옆)", zh: "广州K11购物艺术中心", py: "Guǎngzhōu K11",
        badge: "🛍️ 야경 전후 실내 몰",
        koDesc: "화청광장 CTF 파이낸스센터 저층부에 위치해 주강신성 야경 감상 전후로 현대 미술 전시와 럭셔리 다이닝·차 숍을 둘러보기 좋습니다.",
        meta: "🚶 화청광장 바로 옆 · 🎨 아트 전시·레스토랑",
        img: IMG.gz_museum
      },
      {
        id: "gz_likoufu", kind: "shop", lat: 23.1172, lng: 113.2492,
        label: "광저우주자 리커푸 · 롄샹러우 (기념품)", zh: "广州酒家利口福 · 莲香楼", py: "Lìkǒufú · Liánxiānglóu",
        badge: "🍪 비육류 아내빵·아몬드쿠키",
        koDesc: "광저우 전통 과자 노포 체인으로 계화고, 계란빵(鸡仔饼 채식형), 아몬드 쿠키(杏仁饼), 연자 월병 등 상온 선물을 소포장으로 구매하기 좋습니다.",
        meta: "⚠️ 육류 소시지(广式腊肠)·계란육류 월병 제외 확인",
        img: IMG.gz_shangxiajiu
      }
    ],
    dayRoutes: [
      ["gz_airport", "gz_shamian", "gz_beijinglu"],
      ["gz_beijinglu", "fs_xiqiao", "fs_zumiao"],
      ["gz_chenclan", "gz_guangxiao", "gz_cathedral", "gz_huacheng", "gz_tower"],
      ["gz_yongqing", "gz_qingping", "gz_airport"]
    ],
    daySummaries: [
      "Day 1: 바이윈공항 → 사면도 조계지 산책 → 베이징로 대불사 야경",
      "Day 2: 포산 서초산(남해관음상) → 포산 조묘 사자춤 & 링난천지",
      "Day 3: 진가사·광효사·육용사·성심성당 → 화청광장 & 광저우타워 주강 크루즈",
      "Day 4: 영경방 월극박물관 → 청평시장 구경(비구매) → 바이윈공항 출국"
    ],
    defaultRoute: ["gz_airport", "gz_shamian", "gz_beijinglu"],
    defaultSummary: "Day 1: 바이윈공항 → 사면도 조계지 산책 → 베이징로 대불사 야경",
    decks: [
      {
        title: "식재광저우(食在广州) 미식 문화 · 비구매 공예",
        badge: "조찬 · 광둥 예술",
        items: [
          {
            name: "광둥 야므차(早茶/饮茶) & 약선 보양 문화",
            zh: "一盅两件 · 虾饺/红米肠 · 老火靓汤 · 双皮奶 · 凉茶",
            sub: "아침·점심 차 한 주전자에 딤섬(하가우·홍미창펀·차샤오바오)을 곁들이는 '이중량젠(一盅两件)', 4시간 고은 국물 라오훠량탕, 우유 막을 두 번 굳힌 솽피나이, 거리의 씁쓸한 한방 약차 '량차'가 광둥 식문화의 기둥입니다."
          },
          {
            name: "비구매 광둥 4대 무형문화재 공예·공연 감상",
            zh: "广彩(도자기금채) · 广绣(자수) · 岭南三雕 · 粤剧(월극)",
            sub: "진가사·영경방 월극박물관·사면도에서 광저우 자수 '광슈', 도자기 위에 금칠을 올린 '광차이', 상아/목/벽돌 조각, 전통 오페라 '월극'을 구매 없이 관람할 수 있습니다."
          },
          {
            name: "현지 소비 전용 계절 과일 & 노포 간식",
            zh: "增城荔枝 · 沙田柚 · 艇仔粥 · 牛杂",
            sub: "여름 쩡청 리치·용안·망고스틴, 쫄깃한 내장 꼬치 '니우자(牛杂)', 따끈한 어선죽 '팅짜이저우'는 100% 현지 식도락으로만 즐기세요."
          }
        ]
      },
      {
        title: "광저우 동선별 쇼핑 거점 & 한국 세관 반입 기준",
        badge: "세관 반입 주의",
        items: [
          {
            name: "구도심 노포 vs 톈허 럭셔리 쇼핑몰 이원화",
            zh: "베이징로·영경방(노포) / 太古汇·天环·K11(톈허·주강신성)",
            sub: "기념품(과자·차)은 베이징로·상하구(리커푸/롄샹러우)와 영경방에서, 비를 피하거나 쾌적한 쇼핑·Olé 마트·방수오 서점을 보려면 타이구후이(13.8만㎡)·톈환광장·K11이 최강입니다."
          },
          {
            name: "⭕ 한국 반입 가능(단충차·진피보이·비육류 쿠키)",
            zh: "凤凰单丛 · 陈皮普洱 · 纯杏仁饼/鸡仔饼(无肉) · 广绣纪念品",
            sub: "광둥 대표 우롱차 '펑황단충(凤凰单丛)', 귤껍질 숙성 진피(新会陈皮)·진피 보이차, 고기 성분 없는 순수 아몬드 쿠키(杏仁饼)·연자과자, 캔디형 한방 목캔디·자수 소품은 안전합니다."
          },
          {
            name: "❌ 한국 반입 불가(랍창·거위구이·청평 한약재)",
            zh: "广式腊肠/腊肉 · 真空烧鹅 · 肉松饼 · 动物性中药材 · 鲜果",
            sub: "광둥 대표 선물로 파는 달짝지근한 돼지고기 소시지 '광스 랍창(腊肠)', 진공포장 거위구이(烧鹅), 청평시장 사슴뿔/해마/전갈 등 동물성·CITES 약재 및 생과일은 절대 반입 금지입니다."
          }
        ]
      }
    ],
    dictionary: guangzhouDict
  };

  /* ------------------------------------------------------------------------
   * 5. NANJING PACK (with user notes from Documents/여행리스트/난징)
   * ------------------------------------------------------------------------ */
  const nanjingDict = [
    { cat: "sight", step: "Day 1 역사", ko: "라오먼동 · 부자묘(반지 선착장 1번)", zh: "老门东 · 夫子庙泮池码头1号登船口", py: "Laomendong · Fuzimiao Panchi Matou" },
    { cat: "sight", step: "Day 2 종산", ko: "명효릉 · 중산릉 · 미령궁", zh: "明孝陵 · 中山陵 · 美龄宫", py: "Ming Xiaoling · Zhongshanling · Meilinggong" },
    { cat: "sight", step: "Day 2·3 박물관", ko: "난징박물원 · 육조박물관", zh: "南京博物院 · 六朝博物馆(长江路302号)", py: "Nanjing Bowuyuan · Liuchao Bowuguan" },
    { cat: "sight", step: "Day 3 시내", ko: "총통부 · 난징 1912 · 계명사·현무호", zh: "南京总统府 · 南京1912 · 鸡鸣寺 · 玄武湖", py: "Zongtongfu · Jimingsi · Xuanwuhu" },
    { cat: "sight", step: "선택 1박", ko: "우수산 불정궁(동입구)", zh: "牛首山佛顶宫 (东入口游客中心)", py: "Niushoushan Fodinggong" },
    { cat: "sight", step: "Day 4 추모", ko: "난징대학살기념관 · 운금박물관", zh: "侵华日军南京大屠杀遇难同胞纪念馆 · 云锦博物馆", py: "Yunjin Bowuguan" },
    { cat: "food", step: "카페·미식", ko: "난타이샹 (블루웨일) · 커샹 먹자골목", zh: "南台巷 (蓝鲸咖啡) · 科巷", py: "Nantaixiang · Kexiang" },
    { cat: "shop", step: "우천 1순위", ko: "더지 플라자 (1·2기 화장실/미술관)", zh: "德基广场 (新街口中山路18号)", py: "Deji Guangchang" },
    { cat: "shop", step: "대형 몰", ko: "진잉세계 · 난징 IFC(위안퉁)", zh: "金鹰世界 · 南京国金中心商场(IFC)", py: "Jinying Shijie · Nanjing IFC" },
    { cat: "shop", step: "개방형 몰", ko: "난징 완샹톈디 · 셴펑서점 우타이산", zh: "南京万象天地 · 先锋书店五台山店", py: "Wanxiang Tiandi · Xianfeng Shudian" },
    { cat: "transport", step: "거점·공항", ko: "신지에커우 · 루커우공항 · 난징남역", zh: "新街口 · 南京禄口国际机场 · 南京南站", py: "Xinjiekou · Lukou Jichang" }
  ];

  const nanjing = {
    mapTitle: "난징(南京) 3박 4일 실시간 인터렉티브 동선 지도",
    mapSubtitle: "Nanjing Ming Heritage, Zijin Mountain, Deji Plaza & Qinhuai Map",
    defaultCenter: [32.045, 118.795],
    defaultZoom: 12,
    mapHeight: 460,
    focusPresets: [
      { key: "route", label: "📍 현재 동선" },
      { key: "old", label: "🏮 구도심·친화이·신지에커우", nodeIds: ["nj_laomendong", "nj_fuzimiao", "nj_xinjiekou", "nj_presidential", "nj_1912", "nj_jiming"] },
      { key: "east", label: "⛰️ 종산·박물원", nodeIds: ["nj_zhongshan", "nj_mingxiaoling", "nj_museum"] },
      { key: "all", label: "🗺️ 난징 전체" }
    ],
    nodes: {
      nj_airport: {
        id: "nj_airport", lat: 31.7420, lng: 118.8620, isHub: true,
        label: "난징 루커우국제공항", zh: "南京禄口国际机场", py: "Nánjīng Lùkǒu Jīchǎng",
        badge: "입·출국 공항",
        koDesc: "지하철 S1호선으로 난징남역까지 35분 이동 후 1·3호선으로 신지에커우·부자묘 도심과 바로 이어집니다.",
        meta: "🚇 S1호선 → 난징남역 환승 → 도심 50분",
        img: IMG.nj_airport
      },
      nj_laomendong: {
        id: "nj_laomendong", lat: 32.0124, lng: 118.7865, isHub: false,
        label: "라오먼동 역사지구", zh: "老门东历史文化街区", py: "Lǎoméndōng",
        badge: "고성벽 & 밤 산책",
        koDesc: "남쪽 명 성벽(중화문) 아래 옛 민가와 소박한 서점(셴펑 라오먼동 분점), 계화당우묘·매화고 간식 노점이 모여 있어 부자묘보다 한적하고 고즈넉합니다.",
        meta: "🍪 계화당우묘·매화고 · 대기 길면 간식 후 유람선",
        img: IMG.nj_zhonghuamen
      },
      nj_fuzimiao: {
        id: "nj_fuzimiao", lat: 32.0205, lng: 118.7892, isHub: false,
        label: "부자묘 · 내진회하 유람선 (반지 선착장)", zh: "夫子庙 · 泮池码头1号登船口", py: "Fūzǐmiào · Pànchí Mǎtóu",
        badge: "야간 유람선 18~22시",
        koDesc: "유람선 승선 위치는 '부자묘 반지 선착장 1번 승선구(18:00~22:00 체크인)'입니다. 라오먼동 식당 대기가 길면 유람선 시간에 맞춰 간식만 먹고, 호텔 복귀 후 배달로 편히 식사하세요.",
        meta: "⛴️ 반지 선착장 1번 승선구 · 🌙 진회하 야경",
        img: IMG.nj_fuzimiao
      },
      nj_zhongshan: {
        id: "nj_zhongshan", lat: 32.0648, lng: 118.8482, isHub: false,
        label: "종산풍경구 · 중산릉", zh: "钟山风景区 · 中山陵", py: "Zhōngshān Líng",
        badge: "종산 거대 석계단",
        koDesc: "손문의 392계단 흰 대리석 능묘와 거대한 플라타너스 가로수길(오동대도)이 펼쳐진 종산의 핵심 구역입니다. (월요일 내전 휴관, 여권 무료 예약)",
        meta: "🚇 2호선 무시위안(苜蓿园)/샤마방역 · 🚌 관광 미니트레인",
        img: IMG.nj_zhongshan
      },
      nj_mingxiaoling: {
        id: "nj_mingxiaoling", lat: 32.0575, lng: 118.8438, isHub: false,
        label: "명효릉 (석상길 신도)", zh: "明孝陵 (石象路神道)", py: "Míng Xiàolíng",
        badge: "유네스코 세계유산",
        koDesc: "명나라 태조 주원장의 능묘로, 단풍과 은행나무 사이로 거대한 코끼리·낙타·사자 석상이 줄지은 '석상길(가장 아름다운 600m)'이 명물입니다. 3호문·1호문 동선을 미리 고르세요.",
        meta: "⏱️ 오전 산책 최적 · 📸 석상길 스냅 필수",
        img: IMG.nj_mingxiaoling
      },
      nj_museum: {
        id: "nj_museum", lat: 32.0405, lng: 118.8245, isHub: false,
        label: "난징박물원 (금릉 민국관 포함)", zh: "南京博物院", py: "Nánjīng Bówùyuàn",
        badge: "중국 3대 박물관",
        koDesc: "역사관·특전관·디지털관·민국관·무형유산관이 모인 초대형 박물관입니다. 사전 예약(13~16시 입장권) 확보 시 17시 폐관 전까지 민국거리 세트장과 국보 전시를 둘러봅니다.",
        meta: "🚇 2호선 밍구궁(明故宫)역 · 🎟️ 무료(사전 여권 예약)",
        img: IMG.nj_museum
      },
      nj_1912: {
        id: "nj_1912", lat: 32.0445, lng: 118.7972, isHub: false,
        label: "난징 1912 거리", zh: "南京1912街区", py: "Nánjīng 1912 Jiēqū",
        badge: "민국풍 거리 & 다이닝",
        koDesc: "총통부 서쪽에 인접한 회색 벽돌과 아치형 창문의 민국시대 스타일 상업·다이닝 지구입니다.",
        meta: "🚶 총통부 도보 2분 · ☕ 저녁 휴식·다이닝",
        img: IMG.nj_1912
      },
      nj_presidential: {
        id: "nj_presidential", lat: 32.0448, lng: 118.7988, isHub: false,
        label: "난징 총통부 (근대사 핵심)", zh: "南京总统府", py: "Nánjīng Zǒngtǒngfǔ",
        badge: "600년 권력의 심장",
        koDesc: "명나라 왕부, 청나라 양강총독부, 태평천국 천왕부, 중화민국 총통부가 한 자리에 겹친 근대사의 핵심 유적입니다. 오전 사전 예약을 최우선으로 권장합니다.",
        meta: "🚇 2·3호선 다싱궁(大行宫)역 · 🎟️ 입장권 사전 예약 필수",
        img: IMG.nj_presidential
      },
      nj_jiming: {
        id: "nj_jiming", lat: 32.0612, lng: 118.7955, isHub: false,
        label: "계명사 · 현무호 명성벽 산책", zh: "鸡鸣寺 · 玄武湖 · 明城墙(台城)", py: "Jīmíng Sì · Xuánwǔ Hú",
        badge: "고찰·호수·성벽 뷰",
        koDesc: "노란 외벽의 고찰 계명사와 바로 앞 태성(台城) 명나라 성벽, 탁 트인 현무호 수변 공원까지 한 번에 걷는 난징 도심 대표 산책 코스입니다.",
        meta: "🚇 3·4호선 지밍쓰역 · 🏯 성벽 위에서 호수 조망",
        img: IMG.nj_jiming
      },
      nj_xinjiekou: {
        id: "nj_xinjiekou", lat: 32.0418, lng: 118.7842, isHub: true,
        label: "신지에커우 (지하 쇼핑천국·베이스)", zh: "新街口商圈", py: "Xīnjiēkǒu",
        badge: "교통·숙소·쇼핑 중심",
        koDesc: "지하철 1·2호선이 교차하고 20개가 넘는 출구로 백화점·지하상가가 거미줄처럼 연결된 난징 최고 심장부입니다. 더지 플라자·완샹톈디·난타이샹이 모두 도보권입니다.",
        meta: "🚇 1·2호선 환승 · 🛍️ 더지플라자·카페골목 직결",
        img: IMG.nj_xinjiekou
      },
      nj_memorial: {
        id: "nj_memorial", lat: 32.0352, lng: 118.7445, isHub: false,
        label: "난징대학살기념관 (일정 선택지)", zh: "侵华日军南京大屠杀遇难同胞纪念馆", py: "Nánjīng Dàtúshā Jìniànguǎn",
        badge: "경건한 역사 추모",
        koDesc: "1937년 역사를 기록한 엄숙한 추모 공간입니다. 사용자 노트의 육조박물관(建业/建康 도시사)과 취향·일정에 따라 선택해 방문합니다.",
        meta: "🚇 2호선 윈진루역 · 🎟️ 무료 예약(월 휴관)",
        img: IMG.nj_memorial
      }
    },
    extraPois: [
      {
        id: "nj_sixdynasties", kind: "sight", lat: 32.0422, lng: 118.8012,
        label: "육조박물관 (건업·건강의 시간)", zh: "六朝博物馆 (长江路302号)", py: "Liùcháo Bówùguǎn",
        badge: "★ 건축가 I.M. 페이 · 우천 추천 1순위",
        koDesc: "동오 건업(建业)과 육조 건강(建康)의 실제 성벽 유적 위에 지어진 박물관입니다. 총통부와 도보 3분 거리라 비가 강하게 오는 날 실내 2시간 대안으로 완벽합니다.",
        meta: "🚶 총통부 옆 도보 3분 · 🌧️ 폭우 시 오전 관람 추천",
        img: IMG.nj_sixdynasties
      },
      {
        id: "nj_meiling", kind: "sight", lat: 32.0492, lng: 118.8422,
        label: "미령궁 ('가장 아름다운 목걸이')", zh: "美龄宫 (钟山风景区)", py: "Měilíng Gōng",
        badge: "★ 송미령 별장",
        koDesc: "항공뷰로 보면 황금빛 플라타너스 숲이 에메랄드 펜던트 목걸이처럼 건물(국민정부 주석 관저)을 감싼 명소입니다. 명효릉과 종산 셔틀로 이어집니다.",
        meta: "🍂 오동 가로수 목걸이 뷰 · 명효릉 연계 필수",
        img: IMG.nj_meiling
      },
      {
        id: "nj_niushoushan", kind: "sight", lat: 31.9195, lng: 118.7420,
        label: "우수산 불정궁 (동입구 시간제 예약)", zh: "牛首山 佛顶宫 (东入口游客中心)", py: "Niúshǒushān Fódǐnggōng",
        badge: "★ 초대형 지하 불교 궁전",
        koDesc: "거대한 두리안 돔 아래 지하 6층까지 황금빛 천불전·와불이 펼쳐지는 압도적 공간입니다. 동입구(东入口) 시간대 지정 티켓 예매가 필요하며, D2 피로 시 생략 가능한 선택지입니다.",
        meta: "⏰ 오전 시간대(08:30/10:00) 선택 권장 · 남부 외곽 35분",
        img: IMG.nj_niushoushan
      },
      {
        id: "nj_yunjin", kind: "sight", lat: 32.0372, lng: 118.7458,
        label: "난징 운금(云锦) 박물관", zh: "南京云锦博物馆", py: "Nánjīng Yúnjǐn Bówùguǎn",
        badge: "★ 황실 금사 비단 공예",
        koDesc: "옛 황실 용포를 짜던 세계무형문화유산 '난징 운금' 베틀(5.6m 목제 대조기)로 두 장인이 호흡을 맞춰 금실을 엮는 시연을 직접 관람할 수 있습니다.",
        meta: "🧵 1,600년 황실 비단 베틀 실연 · 기념관 바로 맞은편",
        img: IMG.nj_yunjin
      },
      {
        id: "nj_kexiang", kind: "food", lat: 32.0402, lng: 118.7958,
        label: "커샹(科巷) & 난타이샹(南台巷) 골목", zh: "科巷美食街 · 南台巷(蓝鲸咖啡)", py: "Kēxiàng · Nántáixiàng",
        badge: "🍲 로컬 간식 & 감성 카페",
        koDesc: "신지에커우 바로 동쪽 커샹의 오리기름 사오빙(鸭油酥烧饼)·계란군만두와, 서쪽 난타이샹 카페 골목(블루웨일 커피·체리밤 티라미수)을 취향대로 즐기세요.",
        meta: "🥐 커샹 오전 간식 · ☕ 난타이샹 비 오는 날 카페",
        img: IMG.nj_1912
      },
      {
        id: "nj_deji", kind: "shop", lat: 32.0439, lng: 118.7845,
        label: "더지 플라자 (1·2기 테마 화장실/미술관)", zh: "德基广场 (中山路18号)", py: "Déjī Guǎngchǎng",
        badge: "🛍️ 강우 시 3시간 원스톱 몰",
        koDesc: "신지에커우역 직결 난징 최고 명소 몰입니다. 2기 6층 열대우림 등 층마다 다른 디자인 화장실 투어와 더지미술관(심야 개방), 1기 4층 민국홍공관 식사까지 한 건물에서 해결됩니다.",
        meta: "🚇 신지에커우역 7번출구 · 🌴 2기 6층 화장실·미술관",
        img: IMG.nj_deji
      },
      {
        id: "nj_golden_eagle", kind: "shop", lat: 32.0361, lng: 118.7380,
        label: "진잉세계 (金鹰世界 · 3타워 초대형 몰)", zh: "南京金鹰世界 (应天大街)", py: "Nánjīng Jīnyīng Shìjiè",
        badge: "🛍️ 서부 대형 복합시설",
        koDesc: "세 개 초고층 타워가 하늘다리로 연결된 대형 복합몰(신지에커우 진잉백화점과 별개 위치)로 넓고 여유롭게 식사·쇼핑·휴식을 즐기기 좋습니다.",
        meta: "🚇 2호선 지칭먼다제역 · 🏙️ 3타워 복합몰",
        img: IMG.nj_xinjiekou
      },
      {
        id: "nj_ifc", kind: "shop", lat: 31.9922, lng: 118.7204,
        label: "난징 IFC (국금중심 · 위안퉁역)", zh: "南京国金中心商场 (IFC)", py: "Nánjīng IFC",
        badge: "🛍️ 고급 몰 · 위롄 차루",
        koDesc: "허시 위안퉁역(2·10호선)과 지하 직결된 최신 하이엔드 몰로 비 오는 날 야외 이동 없이 고급 브랜드와 '위롄 차루(裕莲茶楼)' 차 타임을 즐기기 좋습니다.",
        meta: "🚇 2·10호선 위안퉁역 직결 · 🍵 위롄 차루 애프터눈티",
        img: IMG.nj_deji
      },
      {
        id: "nj_avantgarde", kind: "shop", lat: 32.0531, lng: 118.7654,
        label: "셴펑 서점 우타이산 본점 (지하방공호)", zh: "先锋书店 (五台山总店)", py: "Xiānfēng Shūdiàn",
        badge: "🛍️ 세계 최고 아름다운 서점",
        koDesc: "지하 주차장 겸 방공호를 개조해 노란 2차선 경사로와 거대한 십자가 빛이 유명한 독립 서점입니다. 엽서·에코백·난징 테마 굿즈와 카페가 일품입니다.",
        meta: "📚 굿즈·엽서 선물 천국 · 🚕 신지에커우 디디 10분",
        img: IMG.nj_avantgarde
      }
    ],
    dayRoutes: [
      ["nj_airport", "nj_xinjiekou", "nj_laomendong", "nj_fuzimiao"],
      ["nj_mingxiaoling", "nj_zhongshan", "nj_museum", "nj_1912"],
      ["nj_presidential", "nj_jiming", "nj_xinjiekou"],
      ["nj_memorial", "nj_airport"]
    ],
    daySummaries: [
      "Day 1: 루커우공항 → 신지에커우 체크인 → 라오먼동 간식 & 부자묘 반지 선착장 유람선",
      "Day 2: 종산풍경구(명효릉 석상길·미령궁·중산릉) → 난징박물원 → 1912 거리",
      "Day 3: 총통부(오전 예약)·육조박물관 → 계명사·현무호 명성벽 → 더지플라자 쇼핑·휴식",
      "Day 4: 운금박물관 / 추모관 → 신지에커우 마지막 티타임 → 루커우공항 출국"
    ],
    defaultRoute: ["nj_airport", "nj_xinjiekou", "nj_laomendong", "nj_fuzimiao"],
    defaultSummary: "Day 1: 루커우공항 → 신지에커우 체크인 → 라오먼동 간식 & 부자묘 반지 선착장 유람선",
    decks: [
      {
        title: "금릉(金陵) 오리 미식 · 회양식 조차 & 비구매 공예",
        badge: "문서 노트 반영",
        items: [
          {
            name: "광저우 조차와 다른 '회양식 조차(淮扬早茶)' 조합",
            zh: "烫干丝 · 大煮干丝 · 三丁包子 · 翡翠烧卖 · 千层油糕",
            sub: "가늘게 썬 두부채 무침 '탕간쓰'/육수 조림 '대주간쓰', 닭·돼지·죽순이 들어간 '삼정보자', 푸른 채소 '비취소매'는 난징·양저우 회양식 아침에서만 경험할 수 있습니다. (소금 오리 盐水鸭와 구운 오리 南京烤鸭은 서로 다른 끼니에 나눠 맛보세요)"
          },
          {
            name: "진회팔절(秦淮八绝) 길거리 달콤 간식 & 오리기름 빵",
            zh: "鸭油酥烧饼 · 桂花糖芋苗 · 赤豆元宵 · 梅花糕 · 美龄粥",
            sub: "아침엔 오리기름 겹빵 사오빙·소고기 궈톄, 산책 중엔 계화향 토란탕 '계화당우묘', 꽃 모양 틀에 구운 '매화고', 두유·마로 끓인 부드러운 '미령죽'이 딱입니다. 선지·내장 국물(鸭血粉丝汤)이나 돼지껍질 국수(皮肚面)는 취향 확인 후 고르세요."
          },
          {
            name: "비구매 난징 황실 공예 3선",
            zh: "南京云锦(황실 비단) · 雨花石 · 秦淮花灯 · 六朝建康 유적",
            sub: "운금박물관의 5.6m 목제 베틀 금사 직조 시연, 물속에서 영롱하게 빛나는 자갈 '위화석' 전시, 육조박물관의 1,700년 전 동오 건업/건강 도시 유적은 쇼핑 없이 감상만 해도 압도적입니다."
          }
        ]
      },
      {
        title: "난징 우천/휴식 쇼핑몰 전략 & 한국 세관 반입 기준",
        badge: "세관 반입 주의",
        items: [
          {
            name: "강한 비/휴식 시 실내 몰 역할 분담",
            zh: "德基广场(화장실·미술관) · 金鹰世界 · 南京IFC · 万象天地 · 先锋书店",
            sub: "강한 비가 오면 신지에커우 지하로 직결되는 더지 플라자(2기 6층 화장실 디자인 투어+미술관+민국홍공관 식사) 안에서 2~4시간 원스톱으로 해결! 약한 비에는 완샹톈디·난타이샹 카페(블루웨일), 조용한 날은 셴펑서점 우타이산점을 추천합니다."
          },
          {
            name: "⭕ 한국 반입 가능(우화차·양허 바이주·서점 굿즈)",
            zh: "雨花茶(钟山 50~100g) · 洋河 天之蓝/梦之蓝 · 先锋书店 굿즈 · 桂花糕",
            sub: "솔잎처럼 뾰족하게 말린 난징 봄 녹차 '우화차'(산차 중심 소포장 비교), 장쑤 대표 부드러운 바이주 '양허 텐즈란/멍즈란'(면세 2L 한도 내), 셴펑서점 엽서·에코백, 비육류 계화고·연근과자는 깔끔하게 가져갈 수 있습니다."
          },
          {
            name: "❌ 한국 반입 금지(진공 염수압·오리 육가공품)",
            zh: "真空盐水鸭 · 南京板鸭 · 鸭脖/鸭掌 · 大闸蟹",
            sub: "난징 역·공항에 진공포장으로 가득 팔고 있는 '전통 소금 오리(真空盐水鸭)', 오리목/오리발, 육류 월병 등은 진공 상태여도 한국 동물검역상 전량 폐기 대상입니다. 오리 요리는 꼭 현지 식당·호텔 배달로만 즐기세요."
          }
        ]
      }
    ],
    dictionary: nanjingDict
  };

  global.DESTINATION_PACKS = {
    dali_kunming,
    dalian_route,
    dalian,
    sandong_qingdao,
    sandong_yantai,
    joint,
    guangzhou,
    nanjing
  };
})(window);
