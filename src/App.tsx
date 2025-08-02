import { useState } from 'react'
import './App.css'

type QnaItem = {
  idx: number
  question: string
  answer: string
}

function App() {
  const Qnas: QnaItem[] = [
    {
      idx: 1,
      question: 'Q1. Lorem ipsum dolor sit amet consectetur?',
      answer:
        'Lorem ipsum dolor sit amet consectetur. Sit mauris ante sed ullamcorper adipiscing. Cras tortor nunc sed risus sit dictum gravida nunc facilisis. Vulputate sit risus ornare integer ut faucibus posuere. Fringilla eros pulvinar lectus arcu adipiscing nunc. At posuere faucibus urna mattis ipsum velit augue penatibus elementum. Interdum sagittis mi lorem vitae dolor. In diam pulvinar leo elit massa varius aliquam eget. Ut proin urna in sit sodales. Fermentum viverra nisl pellentesque tortor fermentum proin justo purus mollis. Lorem ultrices integer nulla nulla enim amet scelerisque porta eu. Orci dictumst integer auctor turpis venenatis.',
    },
    {
      idx: 2,
      question: 'Q2. Lorem ipsum dolor sit amet consectetur?',
      answer:
        'Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a.',
    },
    {
      idx: 3,
      question: 'Q3. Lorem ipsum dolor sit amet consectetur?',
      answer:
        'Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a. ncfcndjkcnksnooaecmkldnklco cndkjncac akj va.',
    },
    {
      idx: 4,
      question: 'Q4. Lorem ipsum dolor sit amet consectetur?',
      answer:
        'Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.',
    },
    {
      idx: 5,
      question: 'Q5. Lorem ipsum dolor sit amet consectetur?',
      answer:
        'Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.',
    },
  ]

  return (
    <div>
      <h1>Frequently asked questions</h1>

      {Qnas.map((qna) => (
        <AccordionItem
          key={`${qna.idx}-${qna.question}`}
          question={qna.question}
          answer={qna.answer}
        />
      ))}
    </div>
  )
}

export default App

type AccordionItemProps = {
  question: string
  answer: string
}

function AccordionItem({ question, answer }: AccordionItemProps) {
  const [open, setOpen] = useState<boolean>(false)

  return (
    <div>
      <div onClick={() => setOpen(!open)}>{question}</div>
      {open && <div>{answer}</div>}
    </div>
  )
}
