import { id } from 'zod/locales';
import { Button } from './button';
import { useEffect, useState } from 'react';

export function UsersList() {
    const [users, setUsers] = useState<UserProps[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const fetchUsers = async () => {
            try {
            const users = await GetUsers();
            setUsers(users);
            } catch(err) {
                setError(err instanceof Error ? err.message : "Something went wrong")
            } finally {
                setLoading(false)
            }
        };
        fetchUsers();
    }, []); 

    if (loading) {
        return "Loading"
    }

    if (error) {
        return  <p className="text-red-500">{error}</p>;
    }

    return (
        <div className="flex flex-col p-4 m-2 shadow-md bg-white">
            {/* <GetUsersButton onClick={handleClick} /> */}
            <div className="flex flex-col">
                {
                    users.map(user => (
                        <UsersListItem
                            id={user.id}
                            email={user.email}
                            username={user.username}
                            address={user.address}
                        />
                    ))
                }
            </div>
        </div>
    );
}

function UsersListItem({id, email, username, address}: UserProps) {
    return (
        <div key={id} className="flex p-4 m-2 border rounded-lg shadow-md bg-white justify-between">
            <p >{username}</p>
            <p >{email}</p>
            <p >{address.street}, {address.city}, {address.zipcode}</p>
        </div>
    );
}

async function GetUsers(): Promise<UserProps[]> {
    const getUsers = await fetch('https://jsonplaceholder.typicode.com/users').then(response => response.json()).then(data => data as UserProps[]);
    return getUsers
}

function GetUsersButton({ onClick }: GetUsersButtonProps) {
    return (
        <Button
            label="Get Users"
            onClick={onClick}
            variant='primary'
        />
    );
}

interface GetUsersButtonProps {
    onClick: () => void;
}

export interface UserProps {
    id:       number;
    // name:     string;
    username: string;
    email:    string;
    address:  Address;
//     phone:    string;
//     website:  string;
//     company:  Company;
}

export interface Address {
    street:  string;
    suite:   string;
    city:    string;
    zipcode: string;
    geo:     Geo;
}

export interface Address {
    street:  string;
    suite:   string;
    city:    string;
    zipcode: string;
    geo:     Geo;
}

export interface Geo {
    lat: string;
    lng: string;
}

export interface Company {
    name:        string;
    catchPhrase: string;
    bs:          string;
}