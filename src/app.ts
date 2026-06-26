import { envs } from "./config/env.plugin";
import { Server } from "./presentation/server";
import 'dotenv/config'

( async () => {
    main();
})();


function main () {
    Server.start();
    // console.log(envs);
}



