import { Ichika } from "../src";
import { puppetKey } from "./keys/puppet.key.ts";

new Ichika().unlock(new puppetKey()).listen();
