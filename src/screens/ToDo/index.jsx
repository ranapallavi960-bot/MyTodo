import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { Text } from 'react-native';
import styles from './styles';

const Todo = () => {
  const date = new Date();

  const [showInputField, setShowInputField] = useState(false);
  const [isCompletedScreen, setIsCompletedScreen] = useState(false);
  const [allToDo, setAllToDo] = useState([]);
  const [inputData, setInputData] = useState('');
  const [completedTodos, setCompletedTodos] = useState([]);
  const [checkBox, setCheckBox] = useState(false);
  const [isEditting, setIsEditting] = useState(false);
  const [currentEdit, setCurrentEdit] = useState('');

  console.log('Todo', allToDo);
  const onAdd = () => {
    setShowInputField(true);
  };
  function generateId(length) {
    return Math.random()
      .toString(36)
      .slice(2, 2 + length);
  }

  const onSave = () => {

   if (isEditting) {
      // Editing case
      const updatedTodos = allToDo.map(item => {
        if (item.id === currentEdit) {
          return { ...item, title: inputData };
        }
        return item;
      });
      setAllToDo(updatedTodos);
      setIsEditting(false);
      setCurrentEdit('');
    } else {
      // Add new case
      let newTodoItem = {
        id: generateId(10),
        title: inputData,
      };
      setAllToDo([...allToDo, newTodoItem]);
    }

    setInputData('');
    setShowInputField(false);
  };

  // const onSave = () => {
  //   let newTodoItem = {
  //     id: generateId(10),
  //     title: inputData,
  //   };
  //   console.log('New Todo Object: ', newTodoItem);
  //   let updatedTodoArr = [...allToDo];
  //   updatedTodoArr.push(newTodoItem);
  //   setAllToDo(updatedTodoArr);
  //   setInputData('');
  //   setShowInputField(false);
  // };

  const onDelete = id => {
    let reducedTodo = [...allToDo];
    reducedTodo = reducedTodo.filter(item => {
      console.log('Pressed value :', id);
      console.log('filterMethod :', item.id);

      return item.id !== id;
    });

    let removeCompeletedTask = [...completedTodos];
    removeCompeletedTask = removeCompeletedTask.filter(item => {
      return item.id !== id;
    });

    setAllToDo(reducedTodo);
    setCompletedTodos(removeCompeletedTask);
  };
  // const onComplete = index => {
  //   let now = new Date();
  //   let dd = now.getDate();
  //   let mm = now.getMonth();
  //   let yy = now.getFullYear();
  //   let completedOn = dd + '-' + mm + '-' + yy;

  //   let FilteredItem = {
  //     ...allToDo[index],
  //     completedOn: completedOn,
  //   };
  // // let filteredItem=[...allToDo]
  // //  filteredItem=filteredItem.find((item)=>{
  // //   return item.id !== id;

  // //  })

  //   let updatedCompletedArr = [...completedTodos];
  //   updatedCompletedArr.push(FilteredItem);
  //   setCompletedTodos(updatedCompletedArr);
  // };
  // console.log('jjjj', completedTodos);

  const onComplete = id => {
    let now = new Date();
    let dd = now.getDate();
    let mm = now.getMonth() + 1; // month starts from 0
    let yy = now.getFullYear();
    let completedOn = dd + '-' + mm + '-' + yy;

    let item = allToDo.find(todo => todo.id === id);
    let updatedItem = { ...item, completedOn };

    setCompletedTodos([...completedTodos, updatedItem]);
    setAllToDo(allToDo.filter(todo => todo.id !== id));
  };

  // const handleEdidding =(id)=>{
  //   setIsEditting(true)
  //   setInputData(id)

  // }

  const handleEdidding = id => {
    const itemToEdit = allToDo.find(item => item.id === id);
    setIsEditting(true);
    setCurrentEdit(id);
    setInputData(itemToEdit.title); // input box me purana text aayega
    setShowInputField(true); // input box khul jaayega
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{flex:1}}>
      <View style={styles.box1}>
        <View style={styles.setInputField}>
          <View style={styles.setTaskDateAdd}>
            <View>
              <Text style={styles.setTitle}>Today's Task</Text>
              <Text style={styles.setTitle}>{date.toDateString()}</Text>
            </View>

            <Pressable style={styles.setAdd} onPress={() => onAdd()}>
              <Image
                style={styles.setAddIcon}
                source={require('../../assets/images/add.png')}
              />
            </Pressable>
          </View>

          {showInputField ? (
            <View>
              <TextInput
                style={styles.setMyInputData}
                value={inputData}
                placeholder="Write here"
                onChangeText={value => setInputData(value)}
              />

              <Pressable
                style={styles.setPressableBtn}
                onPress={() => onSave()}
              >
                <Text>Save</Text>
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>

      <Pressable style={styles.tasksBtns}>
        <Text
          style={
            !isCompletedScreen ? styles.activeBtn : styles.pendingTaskBtn
          }
          onPress={() => setIsCompletedScreen(false)}
        >
          ToDo
        </Text>
        <Text
          style={
            isCompletedScreen 
              ? styles.activeBtn
              : styles.completedTaskBtn
          }
          onPress={() => setIsCompletedScreen(true)}
        >
          Completed
        </Text>
      </Pressable>

      {!isCompletedScreen &&
       ( allToDo?.length>0? allToDo.map((item, index, id) => {
          return (
            <View key={index}>
              <View style={styles.toDoListBox}>
                  <View style={styles.toDoListItems}>
                    {checkBox ? (
                      <Pressable onPress={() => onComplete(item.id)}>
                        <View style={styles.checkBox}>
                          <Image
                            style={styles.completeIcon}
                            source={require('../../assets/images/done.png')}
                          />
                        </View>
                      </Pressable>
                    ) : (
                      <Pressable onPress={() => onComplete(item.id)}>
                        <View style={styles.checkBox}></View>
                      </Pressable>
                    )}

                    <Text style={styles.setTask}>{item.title}</Text>
                </View>

                <View style={styles.toDoListIcons}>
                  <Pressable
                    onPress={() => onDelete(item.id)}
                    style={styles.setDeleteEditIcons}
                  >
                    <Image
                      style={styles.deleteIcon}
                      source={require('../../assets/images/delete.png')}
                    />
                  </Pressable>

                  <Pressable
                    onPress={() => handleEdidding(item.id)}
                    style={styles.setDeleteEditIcons}
                  >
                    <Image
                      style={styles.editIcon}
                      source={require('../../assets/images/edit.png')}
                    />
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }):
        <View style={styles.noFoundTask}>
          <Text >No Task found</Text>
        </View>)
        
        }        

      {isCompletedScreen &&
      (completedTodos?.length>0? completedTodos.map((item, index) => {
          return (
            <View key={index}>
              <View style={styles.toDoListBoxCompleted}>
                {/* <View style={styles.toDoList}> */}
                  <View style={styles.toDoListItems}>
                    {!checkBox && (
                      <Pressable >
                        <View style={styles.checkBox}>
                          <Image
                            style={styles.completeIcon}
                            source={require('../../assets/images/done.png')}
                          />
                        </View>
                      </Pressable>
                    )}
                    <View>
                    <Text style={styles.setTask}>{item.title}</Text>
                      <Text style={styles.date}>
                    {' '}
                    Completed on : {item.completedOn}
                  </Text>
                    </View>
                  </View>

                {/* </View> */}

                <View style={styles.toDoListIcons}>
                
                  <Pressable onPress={() => onDelete(item.id)}>
                    <Image
                      style={styles.deleteIcon}
                      source={require('../../assets/images/delete.png')}
                    />
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }): <View style={styles.noFoundTask}>
          <Text >No Task found</Text>
        </View>) }
    </ScrollView>
  );
};

export default Todo;
