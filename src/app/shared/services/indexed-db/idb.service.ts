import * as JsStore from 'jsstore';
import { IDataBase, DATA_TYPE, ITable, Connection } from 'jsstore';
import { environment } from 'src/environments/environment';
import { DbInfo } from 'jsstore/dist/ts/common';
declare var require: any;

const getWorkerPath = () => {
  if (environment.production) {
    return require('file-loader?name=scripts/[name].[hash].js!jsstore/dist/jsstore.worker.min.js');
  } else {
    return require('file-loader?name=scripts/[name].[hash].js!jsstore/dist/jsstore.worker.js');
  }
};

// This will ensure that we are using only one instance. 
// Otherwise due to multiple instance multiple worker will be created.
export const idbCon = new JsStore.Connection(new Worker(getWorkerPath().default));
export const dbname = 'CloudClinicIndexedDb';

const getDatabase = () => {
  const tblStudent: ITable = {
    name: 'Drugs',
    columns: {
      drugId: {
        primaryKey: true
      },
      drugName: {
        notNull: true,
        dataType: DATA_TYPE.String
      },
      drugType: {
        dataType: DATA_TYPE.String
      },
      drugFormula: {
        notNull: true,
        dataType: DATA_TYPE.String
      },
      drugPurchasePrice: {
        notNull: true,
        dataType: DATA_TYPE.String
      },
      drugSalePrice: {
        notNull: true,
        dataType: DATA_TYPE.Number
      },
      drugExpiryDate: {
        notNull: true,
        dataType: DATA_TYPE.String
      },
      drugCompany: {
        notNull: true,
        dataType: DATA_TYPE.String
      },
      drugAvailQuantity: {
        notNull: true,
        dataType: DATA_TYPE.Number
      },
      drugEntryDate: {
        notNull: true,
        dataType: DATA_TYPE.String
      }
    }
  };

  const dataBase: IDataBase = {
    name: dbname,
    tables: [tblStudent]
  };
  return dataBase;
};

export const initJsStore = async () => {
  const dataBase = getDatabase();
  idbCon.isDbExist(dbname).then(isExist => {
    if (isExist) {
      idbCon.openDb(dbname);
      return;
    }

    idbCon.initDb(dataBase);
  });
};
