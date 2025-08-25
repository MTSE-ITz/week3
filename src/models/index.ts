import fs from 'fs';
import path from 'path';
import { Sequelize, DataTypes } from 'sequelize';
import process from 'process';

const env = process.env.NODE_ENV || 'development';
const config = require(path.join(__dirname, '/../config/config.json'))[env];

let sequelize: Sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable] as string, config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

interface DbInterface {
  [key: string]: any;
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
}

const db: DbInterface = {
  sequelize,
  Sequelize,
};

fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file.indexOf('.') !== 0 &&
      file !== path.basename(__filename) &&
      (file.slice(-3) === '.ts' || file.slice(-3) === '.js') &&
      file.indexOf('.test.') === -1
  )
  .forEach((file) => {
    const modelModule = require(path.join(__dirname, file));
    const model =
      typeof modelModule.initUserModel === 'function'
        ? modelModule
        : modelModule.default || modelModule;

    if (typeof model.initUserModel === 'function') {
      model.initUserModel(sequelize);
      db[model.User.name] = model.User;
    } else if (typeof model === 'function') {
      const definedModel = model(sequelize, DataTypes);
      db[definedModel.name] = definedModel;
    }
  });

Object.keys(db).forEach((modelName) => {
  if (db[modelName]?.associate) {
    db[modelName].associate(db);
  }
});

export default db;
