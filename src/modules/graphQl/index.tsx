import { gql } from '@apollo/client'
import { useQuery } from '@apollo/client/react'
import React from 'react'

const GET_LOCATIONS = gql`query GetLocations {
        locations {
          id
          name
          description
          photo
        }
      }
`

const GET_COUNTRIES = gql`
query Continents {
  continents {
    name
    countries {
      name
      currency
    }
  }
}`

export default function GraphQl() {
    const { loading, data, error } = useQuery(GET_COUNTRIES)
    console.log(loading, data, error);

    if (loading) {
        return 'loading...'
    }

    if (error) {
        return 'something went wrong'
    }

    return (
        <div>
            {data?.continents?.map(el => (
                <>
                    <p style={{ fontWeight: 900}}>{el.name}</p>
                    {
                        el.countries?.map(subEl => {
                            return (
                                <p>{subEl.name}</p>
                            )
                        })
                    }
                </>
            ))}
        </div>
    )
}
