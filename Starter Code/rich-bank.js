const accounts = [
	{id: 1, owner: "Alice", balance: 500},
	{id: 2, owner: "Bob", balance: 300}
];

function getAccountById (id)
{
	for (const account of accounts)
	{
		if (account.id == id)
		{
			return account;
		}
	}
};

//Returns true if account is already found
function doesIdExist(newAccountId)
{
  const doesIdExist = accounts.find(account => account.id === newAccountId);
  if(doesIdExist == undefined)
  {
		console.log("ID selected is available");
    return false;
  }
  else
  {
		console.log("ID selected is already in use");
    return true;
  }
};


function createAccount (newAccountId, newAccountOwner)
{
	try
	{
		if(0 < newAccountId && doesIdExist(newAccountId) == false && Number.isInteger(newAccountId))
		{
			accounts.push(
				{
					id: newAccountId,
					owner: newAccountOwner,
					balance: "0"
				}
			);
			console.log("Account creation successful")
		}

		if (newAccountOwner !== String || newAccountOwner.length < 3) 
		{
			throw Error("Account owner value not accepted, must have more than 3 letters and requires at least one number.");
		}
		else
		{
			throw Error("Account creation unsuccessful");
		}
	}
	catch
	{
		console.log("Account could not be created. ID must only contain positive integers.")
	}

};

function depositMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found");
	}

	account.balance += amount;
};

function withdrawMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found.");
	}

	if (!Number.isFinite(amount))
	{
		throw new Error("Invalid value for withdrawal amount: The amount must be a finite number.");
	}

	account.balance -= amount;
};

function transferMoney (fromAccountId, toAccountId, amount)
{
	const fromAccount = getAccountById(fromAccountId);
	const toAccount = getAccountById(toAccountId);

	if (!fromAccount)
	{
		throw new Error("Source account not found.");
	}

	if (!Number.isFinite(amount) || amount < 0)
	{
		throw new Error("Invalid value for transfer amount: The amount must be a positive finite number.");
	}

	toAccount.balance += amount;
};

//createAccount(3, "");

/*
Hints:

getAccountById("1");

createAccount(1, "Alice");
createAccount("3", "Charlie");
createAccount(-3, "Charlie");
createAccount(3, ["Charlie"]);
createAccount(3, "");
createAccount(3, "  ");

depositMoney(1, "300")
depositMoney(1, -300)
depositMoney(1, 0)
depositMoney(1, Infinity)
depositMoney(4, 100)

withdrawMoney(1, -100)
withdrawMoney(1, 0)
withdrawMoney(1, 501)

transferMoney(1, 4, 100)
transferMoney(1, 2, 501);
transferMoney(1, 2, 100);
*/
