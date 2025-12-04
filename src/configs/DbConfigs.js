import { createConnection } from "mysql2";

let connection = null;
export async function ConnectDb(){
    try{
    connection = await createConnection({
        host:'localhost',
        user:'root',
        password:'cdac',
        port:3306,
        database:'placementmanagement'

    });
    console.log("database connected");
    }catch(error){
        console.log("Error in db connection");
        console.log(error);
    }
    }

    export function getConnectionObject(){
        return connection;
    
}