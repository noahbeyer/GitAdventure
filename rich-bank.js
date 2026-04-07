const accounts = [
	{id: 1, owner: "Alice", balance: 500},
	{id: 2, owner: "Bob", balance: 300}
];

function getAccountById (id)
{
	for (const account of accounts)
	{
		try
		{
			//Returns account if id matches
			if (account.id == id)
			{
				return account;
			}
			//Returns error if account id doesn't match
			else
			{
				console.log("Account not found");
				throw Error("Account not found");
			}
		}

		catch(Error)
		{
			console.log("Couldn't find account");
		}
	}
}

//Checks if account exists
//If undefined, account already exists, then returns false
//If anything else returns true
function accountExistenceCheck(newAccountId) 
{
	switch (getAccountById(newAccountId)) 
	{
		//Match
		case undefined:
		return true;
	
		//No Match
		default:
		return false;
	}
}

function getAccountById2 (newAccountId)
{
	for (const account of accounts)
	{
			//Returns account if id matches
			if (account.id == newAccountId)
			{
				return true;
			}
			//Returns error if account id doesn't match
			else
			{
				return false;
			}
	}
}

function accountExistenceCheck(newAccountId) 
{
	if(getAccountById2(newAccountId) == true) 
	{
		//True if there is a system match.
		return true;
	}
	else
	{
		//False if there isn't a match, meaning it's safe to create account.
		return false;
	}
}

function createAccount (newAccountId, newAccountOwner)
{
	//Checks if account exists
	//If undefined, account already exists, then returns false
	//If anything else returns true
	try
	{
		//Creates new account if new Id is bigger than 0 and number doesn't exist already
		if(0 < newAccountId && accountExistenceCheck(newAccountId) == false)
		{
			accounts.push
			(
				{
					id: newAccountId,
					owner: newAccountOwner,
					balance: "0"
				}
			);
			return console.log("Account creation successful!")
		}
		if(accountExistenceCheck(newAccountId) == true)
		{
			console.log("Account ID not available!");
			throw Error("Account ID not available!");
			
		}
		if(newAccountId<0)
		{
			console.log("Account ID entered is zero or less");
			throw Error("Account ID entered is zero or less");
		}
		else
		{
			throw Error("Screams into the abyss")
		}
	}
	catch(Error)
	{
		console.log("Creating new account failed.")
	}
}

function depositMoney (accountId, amount)
{
	const account = getAccountById(accountId);

	if (!account)
	{
		throw new Error("Account not found");
	}

	account.balance += amount;
}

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
}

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
}

createAccount("2","Teddy")
//console.log(getAccountById("3"));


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
