import dotenv from "dotenv"
import { Sequelize } from "sequelize"
dotenv.config()

const sequelize = new Sequelize({
  dialect:"postgres",
  username:"postgres",
  host:"localhost",
  port:5432,
  database:String(process.env.DB_NAME as string),
  password:String(process.env.DB_PASSWORD as string),
  logging:false
})

sequelize.authenticate()
.then(() => console.log("DB ulandi"))
.catch((error) => console.log(error.message))

sequelize.sync({force:false})

export default sequelize