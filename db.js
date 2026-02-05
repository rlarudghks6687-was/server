const oracledb = require("oracledb");

//결과물 -> 객체
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

async function getConnection() {
  return await oracledb.getConnection({
    user: "scott",
    password: "tiger",
    connectString: "192.168.0.37:1521/xe",
  }); //세션

  // const result = await conn.execute(
  //   `delete from board
  //    where writer = :writer`,
  //   {
  //     // bno: 20,
  //     // title: "글등록연습20",
  //     writer: "user07",
  //     // content: "글등록연습중",
  //   },
  //   { autoCommit: true },
  // );

  // console.log(result);
  // const { metaData, rows } = await conn.execute(`SELECT * FROM board`);
  // console.log(rows); // {metaDate: [], rows: []}
}
module.exports = { getConnection, oracledb };

// connectFunc();
