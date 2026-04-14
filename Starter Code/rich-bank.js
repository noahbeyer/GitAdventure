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
			throw new Error("Account owner value not accepted, must have more than 3 letters and requires at least one number.");
		}
		else
		{
			throw new Error("Account creation unsuccessful");
		}
	}
	catch
	{
		console.error("Account could not be created. ID must only contain positive integers.");	
	}

};

function depositMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found");
	}

	if(amount < 0)
	{
		throw new Error("Deposit must be greater than 0")
	}
//Got idea from Stackoverflow.com
	if(typeof amount === 'string' || amount instanceof String)
	{
		throw new Error("Cannot use quotations")
	}
	//Try function purpose
	try
	{
		account.balance += amount;
	}
	catch(Error)
	{
		console.error("Error Occured during deposit");
	}
};

function withdrawMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	//Try
	try
	{
		if (!account)
	{
		throw new Error("Account not found.");
	}

	if (!Number.isFinite(amount))
	{
		throw new Error("Invalid value for withdrawal amount: The amount must be a finite number.");
	}

	if (amount<0) 
	{
		throw new Error("Amount to withdraw needs to be positive");
	}

	if (account.balance < 0) 
	{
		throw new Error("withdraw would put balance into the negatives");
	}

	account.balance -= amount;

	}
	catch(Error)
	{
		console.error("Error occured during withdrawl")
	}
};

function transferMoney (fromAccountId, toAccountId, amount)
{
	const fromAccount = getAccountById(fromAccountId);
	const toAccount = getAccountById(toAccountId);

	//Try
	try
	{
		if (!fromAccount||!toAccount)
		{
			throw new Error("Source account not found.");
		}

		if (fromAccount.balance - amount < 0) 
		{
			throw new Error("Account withdrawn from cannot be negative");
		}

		if (!Number.isFinite(amount) || amount < 0)
		{
			throw new Error("Invalid value for transfer amount: The amount must be a positive finite number.");
		}
			fromAccount.balance -= amount;
			toAccount.balance += amount;

	}
	catch
	{
		throw new Error("Error occured during transfer");
	}
};

transferMoney(1,2,500);
console.log(getAccountById(1));
console.log(getAccountById(2));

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
