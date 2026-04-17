


import React from 'react'
import Layout from '../components/Layout'
import { Box, Typography } from '@mui/material'

const About = () => {
  return (
    <Layout>
      <Box sx={{
        my:10,
        textAlign:"center",
        p:3,
        "& h4":{
          fontWeight:"bold",
          my:2,
          fontSize:"2rem" 
        },
        "& p":{
          textAlign:"justify"
        },
       "@media (max-width:600px)":{
        mt:0,
        "& h4":{
          fontSize:"1.1rem",
        }
       } 
      }}>
 <Typography variant='h4'>
  Welcome To My Resturant
 </Typography>
 <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis mollitia aliquid nostrum sequi quia blanditiis, quaerat id molestias nisi, eum cupiditate illo possimus provident iure? Tempore dolorum modi aut vel enim incidunt minima corporis, voluptate consectetur, laudantium eum natus laborum harum temporibus autem sequi ullam odit quasi culpa ut quam sunt quod? Alias modi minima laborum, commodi consequatur hic ipsa sit cum animi pariatur, odio inventore ad molestias laudantium porro rerum exercitationem tempora, iusto culpa nihil repudiandae quaerat? Aliquam voluptate incidunt ipsa sed quas, minus repellat asperiores blanditiis! Minima consectetur itaque asperiores, distinctio dolor reprehenderit ab quasi sunt nobis? Iusto.</p>
 <br/>
 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda eveniet similique aspernatur odio repellat dolore expedita ipsum. Nihil eius molestias eligendi pariatur, dolore voluptatum corporis enim! Fugiat quis consequuntur dignissimos impedit, suscipit culpa debitis quidem, quaerat excepturi ab tempora quod animi aperiam commodi? Ratione ea alias maiores deleniti nam numquam voluptates labore nesciunt error quasi iusto tempore voluptas aspernatur nostrum, repudiandae, libero eveniet. Voluptatem nam sit eos, nihil magnam libero quaerat exercitationem culpa natus recusandae odio commodi, architecto reprehenderit optio in dicta? Aspernatur iste eligendi, aut aliquid temporibus inventore. Aspernatur, debitis voluptatem qui quod ipsam cumque quisquam voluptas quae soluta?</p>
      </Box>
    </Layout>
  )
}

export default About
