const GlobalDatabase = {
    modern: { // 2015 - 2025
        forwards: [
            { name: "Lionel Messi", base: 92, cups: 45, img: "https://img.a.transfermarkt.technology/portrait/header/28003-1710242427.jpg" },
            { name: "Cristiano Ronaldo", base: 91, cups: 35, img: "https://img.a.transfermarkt.technology/portrait/header/8198-1694609670.jpg" },
            { name: "Erling Haaland", base: 91, cups: 8, img: "https://img.a.transfermarkt.technology/portrait/header/418560-1721035513.jpg" },
            { name: "Kylian Mbappé", base: 91, cups: 17, img: "https://img.a.transfermarkt.technology/portrait/header/342229-1632683753.jpg" },
            { name: "Mohamed Salah", base: 89, cups: 10, img: "https://img.a.transfermarkt.technology/portrait/header/148455-1546613624.jpg" },
            { name: "Robert Lewandowski", base: 90, cups: 28, img: "https://img.a.transfermarkt.technology/portrait/header/38253-1701118759.jpg" },
            { name: "Vinícius Júnior", base: 90, cups: 12, img: "https://img.a.transfermarkt.technology/portrait/header/445960-1675086111.jpg" },
            { name: "Harry Kane", base: 90, cups: 1, img: "https://img.a.transfermarkt.technology/portrait/header/132098-1721035570.jpg" }
        ],
        midfielders: [
            { name: "Kevin De Bruyne", base: 91, cups: 22, img: "https://img.a.transfermarkt.technology/portrait/header/88755-1721035655.jpg" },
            { name: "Rodri", base: 90, cups: 15, img: "https://img.a.transfermarkt.technology/portrait/header/357565-1683882200.jpg" },
            { name: "Luka Modric", base: 88, cups: 33, img: "https://img.a.transfermarkt.technology/portrait/header/27992-1683881432.jpg" },
            { name: "Jude Bellingham", base: 89, cups: 5, img: "https://img.a.transfermarkt.technology/portrait/header/581671-1693987813.jpg" },
            { name: "Bernardo Silva", base: 88, cups: 20, img: "https://img.a.transfermarkt.technology/portrait/header/241641-1683882329.jpg" }
        ],
        defenders: [
            { name: "Virgil van Dijk", base: 89, cups: 10, img: "https://img.a.transfermarkt.technology/portrait/header/139208-1583314051.jpg" },
            { name: "Antonio Rüdiger", base: 87, cups: 14, img: "https://img.a.transfermarkt.technology/portrait/header/86202-1683881682.jpg" },
            { name: "Ruben Dias", base: 88, cups: 11, img: "https://img.a.transfermarkt.technology/portrait/header/258004-1683882414.jpg" }
        ],
        keepers: [
            { name: "Alisson Becker", base: 89, cups: 12, img: "https://img.a.transfermarkt.technology/portrait/header/105470-1669302115.jpg" },
            { name: "Thibaut Courtois", base: 90, cups: 20, img: "https://img.a.transfermarkt.technology/portrait/header/108390-1683881358.jpg" }
        ]
    },
    classic: { // 1995 - 2014
        forwards: [
            { name: "Ronaldo Nazário", base: 94, cups: 18, img: "https://img.a.transfermarkt.technology/portrait/header/3140-1449133880.jpg" },
            { name: "Ronaldinho", base: 91, cups: 13, img: "https://img.a.transfermarkt.technology/portrait/header/3373-1449133912.jpg" },
            { name: "Thierry Henry", base: 92, cups: 21, img: "https://img.a.transfermarkt.technology/portrait/header/3207-1449133941.jpg" },
            { name: "Zlatan Ibrahimović", base: 90, cups: 32, img: "https://img.a.transfermarkt.technology/portrait/header/3455-1678877119.jpg" },
            { name: "Wayne Rooney", base: 89, cups: 16, img: "https://img.a.transfermarkt.technology/portrait/header/3332-1449133932.jpg" }
        ],
        midfielders: [
            { name: "Zinedine Zidane", base: 94, cups: 15, img: "https://img.a.transfermarkt.technology/portrait/header/3111-1449133870.jpg" },
            { name: "Andrés Iniesta", base: 91, cups: 37, img: "https://img.a.transfermarkt.technology/portrait/header/3306-1696409054.jpg" },
            { name: "Xavi Hernandez", base: 91, cups: 33, img: "https://img.a.transfermarkt.technology/portrait/header/3302-1449133924.jpg" },
            { name: "Steven Gerrard", base: 89, cups: 11, img: "https://img.a.transfermarkt.technology/portrait/header/3109-1449133868.jpg" },
            { name: "Andrea Pirlo", base: 90, cups: 19, img: "https://img.a.transfermarkt.technology/portrait/header/3153-1449133886.jpg" },
            { name: "Kaká", base: 91, cups: 10, img: "https://img.a.transfermarkt.technology/portrait/header/3366-1449133908.jpg" }
        ],
        defenders: [
            { name: "Paolo Maldini", base: 94, cups: 26, img: "https://img.a.transfermarkt.technology/portrait/header/3169-1449133892.jpg" },
            { name: "Roberto Carlos", base: 90, cups: 22, img: "https://img.a.transfermarkt.technology/portrait/header/3353-1449133902.jpg" },
            { name: "Carles Puyol", base: 89, cups: 26, img: "https://img.a.transfermarkt.technology/portrait/header/3304-1449133928.jpg" },
            { name: "Fabio Cannavaro", base: 91, cups: 10, img: "https://img.a.transfermarkt.technology/portrait/header/3344-1449133898.jpg" }
        ],
        keepers: [
            { name: "Iker Casillas", base: 91, cups: 24, img: "https://img.a.transfermarkt.technology/portrait/header/3181-1449133894.jpg" },
            { name: "Gianluigi Buffon", base: 92, cups: 28, img: "https://img.a.transfermarkt.technology/portrait/header/3323-1691048689.jpg" }
        ]
    },
    vintage: { // Pre-1995
        forwards: [
            { name: "Pelé", base: 95, cups: 27, img: "https://img.a.transfermarkt.technology/portrait/header/15175-1449134101.jpg" },
            { name: "Diego Maradona", base: 94, cups: 9, img: "https://img.a.transfermarkt.technology/portrait/header/8024-1449134118.jpg" },
            { name: "Johan Cruyff", base: 93, cups: 22, img: "https://img.a.transfermarkt.technology/portrait/header/15177-1449134103.jpg" },
            { name: "Eusébio", base: 92, cups: 17, img: "https://img.a.transfermarkt.technology/portrait/header/15174-1449134100.jpg" },
            { name: "Ferenc Puskás", base: 92, cups: 15, img: "https://img.a.transfermarkt.technology/portrait/header/15172-1449134098.jpg" },
            { name: "Gerd Müller", base: 91, cups: 16, img: "https://img.a.transfermarkt.technology/portrait/header/15179-1449134105.jpg" },
            { name: "Marco van Basten", base: 91, cups: 18, img: "https://img.a.transfermarkt.technology/portrait/header/15181-1449134107.jpg" }
        ],
        midfielders: [
            { name: "Michel Platini", base: 92, cups: 12, img: "https://img.a.transfermarkt.technology/portrait/header/15176-1449134102.jpg" },
            { name: "Zico", base: 91, cups: 14, img: "https://img.a.transfermarkt.technology/portrait/header/15180-1449134106.jpg" },
            { name: "Bobby Charlton", base: 90, cups: 10, img: "https://img.a.transfermarkt.technology/portrait/header/15171-1449134097.jpg" }
        ],
        defenders: [
            { name: "Franz Beckenbauer", base: 94, cups: 19, img: "https://img.a.transfermarkt.technology/portrait/header/15178-1449134104.jpg" },
            { name: "Franco Baresi", base: 93, cups: 21, img: "https://img.a.transfermarkt.technology/portrait/header/15182-1449134108.jpg" },
            { name: "Bobby Moore", base: 91, cups: 5, img: "https://img.a.transfermarkt.technology/portrait/header/15173-1449134099.jpg" }
        ],
        keepers: [
            { name: "Lev Yashin", base: 94, cups: 8, img: "https://img.a.transfermarkt.technology/portrait/header/15170-1449134096.jpg" },
            { name: "Dino Zoff", base: 91, cups: 13, img: "https://img.a.transfermarkt.technology/portrait/header/15183-1449134109.jpg" }
        ]
    }
};